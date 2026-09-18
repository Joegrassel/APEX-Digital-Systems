import { getSql, type Sql } from "@/lib/db";
import {
  fingerprintOf,
  IDEMPOTENCY_LOCK_MS,
  IDEMPOTENCY_TTL_MS,
} from "@/lib/idempotency";

export type IdempotencyClaim =
  | { kind: "fresh" }
  | { kind: "replay"; status: number; body: string }
  | { kind: "conflict"; reason: "in_progress" | "payload_mismatch" };

function expiresAtIso() {
  return new Date(Date.now() + IDEMPOTENCY_TTL_MS).toISOString();
}

async function db(sql?: Sql) {
  return sql ?? (await getSql());
}

/** Transaction-scoped lock. Second delivery of the same key waits, then sees the winner. */
export async function lockStripeEvent(sql: Sql, eventId: string) {
  await sql`select pg_advisory_xact_lock(hashtext(${"apex.stripe"}), hashtext(${eventId}))`;
}

async function readKey(sql: Sql, key: string, forUpdate: boolean) {
  if (forUpdate) {
    const existing = await sql<{
      fingerprint: string;
      status: string;
      status_code: number | null;
      response_body: string | null;
      locked_at: string;
    }>`
      select fingerprint, status, status_code, response_body, locked_at::text
      from idempotency_keys
      where key = ${key}
      for update
    `;
    return existing[0] ?? null;
  }
  const existing = await sql<{
    fingerprint: string;
    status: string;
    status_code: number | null;
    response_body: string | null;
    locked_at: string;
  }>`
    select fingerprint, status, status_code, response_body, locked_at::text
    from idempotency_keys
    where key = ${key}
  `;
  return existing[0] ?? null;
}

function decideExisting(
  row: NonNullable<Awaited<ReturnType<typeof readKey>>>,
  fingerprint: string,
): IdempotencyClaim | "stale" {
  if (row.fingerprint !== fingerprint) {
    return { kind: "conflict", reason: "payload_mismatch" };
  }
  if (row.status === "completed" && row.status_code != null && row.response_body != null) {
    return { kind: "replay", status: row.status_code, body: row.response_body };
  }
  const lockedAt = Date.parse(row.locked_at);
  if (row.status === "processing" && Date.now() - lockedAt < IDEMPOTENCY_LOCK_MS) {
    return { kind: "conflict", reason: "in_progress" };
  }
  return "stale";
}

/**
 * Claim a key. Call inside `withTransaction` after `lockStripeEvent` so two
 * Stripe deliveries serialize on the same row.
 */
export async function claimIdempotencyKey(
  input: { key: string; scope: string; fingerprint: string },
  sqlClient?: Sql,
): Promise<IdempotencyClaim> {
  const sql = await db(sqlClient);
  await sql`delete from idempotency_keys where expires_at < now()`;

  const inserted = await sql<{ key: string }>`
    insert into idempotency_keys (key, scope, fingerprint, status, expires_at)
    values (
      ${input.key},
      ${input.scope},
      ${input.fingerprint},
      ${"processing"},
      ${expiresAtIso()}
    )
    on conflict (key) do nothing
    returning key
  `;
  if (inserted.length > 0) return { kind: "fresh" };

  const row = await readKey(sql, input.key, true);
  if (!row) return { kind: "fresh" };
  const decision = decideExisting(row, input.fingerprint);
  if (decision !== "stale") return decision;

  const took = await sql<{ key: string }>`
    update idempotency_keys
    set status = ${"processing"},
        locked_at = now(),
        status_code = null,
        response_body = null,
        completed_at = null,
        expires_at = ${expiresAtIso()}
    where key = ${input.key}
      and status <> ${"completed"}
    returning key
  `;
  if (took.length === 0) {
    const again = await readKey(sql, input.key, true);
    if (again) {
      const next = decideExisting(again, input.fingerprint);
      if (next !== "stale") return next;
    }
    return { kind: "conflict", reason: "in_progress" };
  }
  return { kind: "fresh" };
}

export async function completeIdempotencyKey(
  key: string,
  status: number,
  body: string,
  sqlClient?: Sql,
) {
  const sql = await db(sqlClient);
  await sql`
    update idempotency_keys
    set status = ${"completed"},
        status_code = ${status},
        response_body = ${body},
        completed_at = now()
    where key = ${key}
  `;
}

export async function abortIdempotencyKey(key: string, sqlClient?: Sql) {
  const sql = await db(sqlClient);
  await sql`
    delete from idempotency_keys
    where key = ${key} and status = ${"processing"}
  `;
}

export function payloadFingerprint(payload: string) {
  return fingerprintOf(payload);
}
