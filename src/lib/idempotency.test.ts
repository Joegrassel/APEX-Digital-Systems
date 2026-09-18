import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fingerprintOf,
  idempotencyKeyFor,
  newIdempotencyKey,
  stripeIdempotencyHeaders,
} from "./idempotency.ts";

test("deterministic keys stay stable for the same event", () => {
  const a = idempotencyKeyFor("stripe_event", "evt_1");
  const b = idempotencyKeyFor("stripe_event", "evt_1");
  assert.equal(a, b);
  assert.match(a, /^stripe_event_[0-9a-f]{32}$/);
});

test("different events get different keys", () => {
  assert.notEqual(
    idempotencyKeyFor("stripe_event", "evt_1"),
    idempotencyKeyFor("stripe_event", "evt_2"),
  );
});

test("fingerprints match only on identical payload", () => {
  assert.equal(fingerprintOf("a"), fingerprintOf("a"));
  assert.notEqual(fingerprintOf("a"), fingerprintOf("a "));
});

test("Stripe header uses the Idempotency-Key name", () => {
  const key = newIdempotencyKey();
  assert.equal(stripeIdempotencyHeaders(key)["Idempotency-Key"], key);
  assert.match(key, /^[0-9a-f-]{36}$/i);
});
