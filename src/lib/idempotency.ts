import { createHash, randomUUID } from "node:crypto";

/** Stripe retains idempotency keys for 24 hours. */
export const IDEMPOTENCY_TTL_MS = 24 * 60 * 60 * 1000;

/** Stale "processing" lock — retry is allowed after this. */
export const IDEMPOTENCY_LOCK_MS = 30_000;

export function newIdempotencyKey() {
  return randomUUID();
}

/** Deterministic key for the same logical operation (webhook event, session, etc.). */
export function idempotencyKeyFor(scope: string, ...parts: string[]) {
  const digest = createHash("sha256").update([scope, ...parts].join("\0")).digest("hex").slice(0, 32);
  return `${scope}_${digest}`;
}

export function fingerprintOf(...parts: string[]) {
  return createHash("sha256").update(parts.join("\0"), "utf8").digest("hex");
}

export function stripeIdempotencyHeaders(key: string): Record<string, string> {
  return { "Idempotency-Key": key };
}
