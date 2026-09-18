import { env } from "@/lib/env.server";
import { getSql, withTransaction, type Sql } from "@/lib/db";
import { constructStripeEvent } from "@/lib/stripe-signature";
import {
  abortIdempotencyKey,
  claimIdempotencyKey,
  completeIdempotencyKey,
  lockStripeEvent,
  payloadFingerprint,
} from "@/lib/idempotency.server";

export const STRIPE_WEBHOOK_EVENTS = [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "invoice.paid",
  "customer.subscription.updated",
  "customer.subscription.deleted",
] as const;

type StripeObject = {
  id?: string;
  object?: string;
  mode?: string;
  payment_status?: string;
  amount_total?: number;
  currency?: string;
  customer_email?: string;
  customer_details?: { email?: string | null } | null;
  client_reference_id?: string | null;
  metadata?: Record<string, string> | null;
  billing_reason?: string;
  amount_paid?: number;
  customer?: string;
  lines?: { data?: Array<{ description?: string; amount?: number }> };
};

type StripeEvent = {
  id: string;
  type: string;
  livemode?: boolean;
  data?: { object?: StripeObject };
};

export function webhookConfigured() {
  return Boolean(env("STRIPE_WEBHOOK_SECRET"));
}

export async function handleStripeWebhook(request: Request): Promise<Response> {
  if (request.method === "GET") {
    const sql = await getSql();
    const rows = await sql<{ count: number }>`select count(*)::int as count from stripe_events`;
    const keys = await sql<{ count: number }>`select count(*)::int as count from idempotency_keys`;
    return Response.json({
      ok: true,
      configured: webhookConfigured(),
      events: STRIPE_WEBHOOK_EVENTS,
      received: rows[0]?.count ?? 0,
      idempotencyKeys: keys[0]?.count ?? 0,
    });
  }

  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret) {
    return Response.json(
      { error: "STRIPE_WEBHOOK_SECRET is not set" },
      { status: 503 },
    );
  }

  const payload = await request.text();
  let event: StripeEvent;
  try {
    event = constructStripeEvent<StripeEvent>(
      payload,
      request.headers,
      secret,
    );
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (!event?.id || !event.type) {
    return Response.json({ error: "Invalid event" }, { status: 400 });
  }

  const key = event.id;

  try {
    return await withTransaction(async (sql) => {
      await lockStripeEvent(sql, key);
      const claim = await claimIdempotencyKey(
        {
          key,
          scope: "stripe_event",
          fingerprint: payloadFingerprint(payload),
        },
        sql,
      );

      if (claim.kind === "replay") {
        return new Response(claim.body, {
          status: claim.status,
          headers: {
            "content-type": "application/json",
            "idempotent-replayed": "true",
          },
        });
      }
      if (claim.kind === "conflict" && claim.reason === "in_progress") {
        return Response.json(
          { received: true, pending: true },
          { status: 200, headers: { "idempotent-replayed": "pending" } },
        );
      }
      if (claim.kind === "conflict") {
        return Response.json(
          { error: "Idempotency conflict", reason: claim.reason },
          { status: 409 },
        );
      }

      await sql`
        insert into stripe_events (id, type, livemode)
        values (${event.id}, ${event.type}, ${Boolean(event.livemode)})
        on conflict (id) do nothing
      `;

      if (
        event.type === "checkout.session.completed" ||
        event.type === "checkout.session.async_payment_succeeded"
      ) {
        await recordSession(sql, event.data?.object);
      }

      if (event.type === "invoice.paid") {
        await recordInvoice(sql, event.data?.object);
      }

      const body = JSON.stringify({ received: true });
      await completeIdempotencyKey(key, 200, body, sql);
      return new Response(body, {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    });
  } catch (err) {
    await abortIdempotencyKey(key);
    throw err;
  }
}

async function recordSession(sql: Sql, session: StripeObject | undefined) {
  if (!session?.id) return;
  if (session.payment_status && session.payment_status !== "paid") return;
  const email = session.customer_details?.email || session.customer_email || null;
  const productId = session.client_reference_id || session.metadata?.productId || null;
  await sql`
    insert into stripe_orders (id, product_id, email, amount_cents, currency, mode, status)
    values (
      ${session.id},
      ${productId},
      ${email},
      ${session.amount_total ?? null},
      ${session.currency ?? "usd"},
      ${session.mode ?? "payment"},
      ${"paid"}
    )
    on conflict (id) do update set
      product_id = excluded.product_id,
      email = excluded.email,
      amount_cents = excluded.amount_cents,
      status = excluded.status
  `;
}

async function recordInvoice(sql: Sql, invoice: StripeObject | undefined) {
  if (!invoice?.id) return;
  const productId =
    invoice.metadata?.productId ||
    (invoice.billing_reason === "subscription_cycle" ? "pro-plan" : "pro-plan");
  await sql`
    insert into stripe_orders (id, product_id, email, amount_cents, currency, mode, status)
    values (
      ${invoice.id},
      ${productId},
      ${invoice.customer_email ?? null},
      ${invoice.amount_paid ?? null},
      ${invoice.currency ?? "usd"},
      ${"subscription"},
      ${"paid"}
    )
    on conflict (id) do nothing
  `;
}

export async function webhookStatus() {
  const sql = await getSql();
  const counts = await sql<{ count: number }>`select count(*)::int as count from stripe_events`;
  const last = await sql<{ type: string; received_at: string }>`
    select type, received_at::text from stripe_events order by received_at desc limit 1
  `;
  const orders = await sql<{ count: number }>`select count(*)::int as count from stripe_orders`;
  return {
    configured: webhookConfigured(),
    eventsReceived: counts[0]?.count ?? 0,
    ordersRecorded: orders[0]?.count ?? 0,
    lastEventType: last[0]?.type ?? null,
    lastEventAt: last[0]?.received_at ?? null,
  };
}
