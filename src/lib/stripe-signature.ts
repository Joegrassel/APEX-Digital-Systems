import { createHmac, timingSafeEqual } from "node:crypto";

const DEFAULT_TOLERANCE_SEC = 300;

function parseHeader(header: string) {
  const parts: { t?: string; v1: string[] } = { v1: [] };
  for (const item of header.split(",")) {
    const eq = item.indexOf("=");
    if (eq < 0) continue;
    const key = item.slice(0, eq).trim();
    const value = item.slice(eq + 1).trim();
    if (key === "t") parts.t = value;
    if (key === "v1") parts.v1.push(value);
  }
  return parts;
}

function signatureHeader(headers: Headers | string | null) {
  if (typeof headers === "string" || headers == null) return headers;
  return headers.get("stripe-signature") ?? headers.get("Stripe-Signature");
}

export function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
  toleranceSec = DEFAULT_TOLERANCE_SEC,
) {
  const trimmedSecret = secret.trim();
  if (!trimmedSecret) throw new Error("Missing Stripe webhook secret");
  if (!payload) throw new Error("Empty Stripe payload");
  if (!header) throw new Error("Missing Stripe-Signature header");
  const { t, v1 } = parseHeader(header);
  if (!t || v1.length === 0) throw new Error("Malformed Stripe-Signature header");
  const timestamp = Number(t);
  if (!Number.isFinite(timestamp)) throw new Error("Invalid Stripe timestamp");
  if (Math.abs(nowSec - timestamp) > toleranceSec) {
    throw new Error("Stripe timestamp outside tolerance");
  }
  const expectedHex = createHmac("sha256", trimmedSecret)
    .update(`${t}.${payload}`, "utf8")
    .digest("hex");
  const expected = Buffer.from(expectedHex, "utf8");
  const ok = v1.some((sig) => {
    try {
      const given = Buffer.from(sig, "utf8");
      return given.length === expected.length && timingSafeEqual(given, expected);
    } catch {
      return false;
    }
  });
  if (!ok) throw new Error("Invalid Stripe signature");
}

/** Stripe-style construct: verify the raw body, then parse. Never parse first. */
export function constructStripeEvent<T = Record<string, unknown>>(
  payload: string,
  header: string | Headers | null,
  secret: string,
  nowSec?: number,
): T {
  verifyStripeSignature(payload, signatureHeader(header), secret, nowSec);
  const event = JSON.parse(payload) as T;
  return event;
}
