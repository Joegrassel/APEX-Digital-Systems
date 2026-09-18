import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { constructStripeEvent, verifyStripeSignature } from "./stripe-signature.ts";

const SECRET = "whsec_test_secret";
const PAYLOAD = '{"id":"evt_1","object":"event","type":"checkout.session.completed"}';
const T = 1_700_000_000;

function v1(payload: string, secret: string, t: number) {
  return createHmac("sha256", secret).update(`${t}.${payload}`, "utf8").digest("hex");
}

function header(payload: string, secret = SECRET, t = T, extra = "") {
  return `t=${t},v1=${v1(payload, secret, t)}${extra}`;
}

test("accepts a valid Stripe signature (whsec_ secret, raw JSON)", () => {
  verifyStripeSignature(PAYLOAD, header(PAYLOAD), SECRET, T);
});

test("accepts when one of several v1 signatures matches (secret rotation)", () => {
  const stale = v1(PAYLOAD, "whsec_old", T);
  const live = v1(PAYLOAD, SECRET, T);
  verifyStripeSignature(PAYLOAD, `t=${T},v1=${stale},v1=${live}`, SECRET, T);
});

test("ignores v0 and still verifies v1", () => {
  verifyStripeSignature(PAYLOAD, `${header(PAYLOAD)},v0=${"0".repeat(64)}`, SECRET, T);
});

test("accepts timestamp exactly at 300s tolerance", () => {
  verifyStripeSignature(PAYLOAD, header(PAYLOAD), SECRET, T + 300);
});

test("rejects a stale timestamp (301s)", () => {
  assert.throws(
    () => verifyStripeSignature(PAYLOAD, header(PAYLOAD), SECRET, T + 301),
    /tolerance/,
  );
});

test("rejects a tampered payload", () => {
  assert.throws(
    () => verifyStripeSignature(PAYLOAD + " ", header(PAYLOAD), SECRET, T),
    /Invalid Stripe signature/,
  );
});

test("rejects a missing header", () => {
  assert.throws(() => verifyStripeSignature(PAYLOAD, null, SECRET, T), /Missing/);
});

test("rejects a header with only v0", () => {
  assert.throws(
    () => verifyStripeSignature(PAYLOAD, `t=${T},v0=${v1(PAYLOAD, SECRET, T)}`, SECRET, T),
    /Malformed/,
  );
});

test("rejects the wrong secret", () => {
  assert.throws(
    () => verifyStripeSignature(PAYLOAD, header(PAYLOAD), "whsec_other", T),
    /Invalid Stripe signature/,
  );
});

test("rejects an empty payload", () => {
  assert.throws(() => verifyStripeSignature("", header(""), SECRET, T), /Empty/);
});

test("constructStripeEvent verifies then parses", () => {
  const event = constructStripeEvent<{ id: string; type: string }>(
    PAYLOAD,
    header(PAYLOAD),
    SECRET,
    T,
  );
  assert.equal(event.id, "evt_1");
  assert.equal(event.type, "checkout.session.completed");
});

test("constructStripeEvent reads Stripe-Signature from Headers", () => {
  const headers = new Headers({ "Stripe-Signature": header(PAYLOAD) });
  const event = constructStripeEvent<{ id: string }>(PAYLOAD, headers, SECRET, T);
  assert.equal(event.id, "evt_1");
});

test("constructStripeEvent refuses a tampered body", () => {
  assert.throws(
    () => constructStripeEvent(PAYLOAD + " ", header(PAYLOAD), SECRET, T),
    /Invalid Stripe signature/,
  );
});

