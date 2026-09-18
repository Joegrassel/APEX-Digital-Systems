/** Live Stripe Payment Links from the APEX / SocialStream shop. */
export const STRIPE_LINKS: Record<string, string> = {
  "real-estate": "https://buy.stripe.com/8x2aEX4l617abse6wWfYY00",
  clinic: "https://buy.stripe.com/4gM9AT7xi9DGfIucVkfYY01",
  boutique: "https://buy.stripe.com/7sYcN59FqaHKcwi2gGfYY02",
  "pro-plan": "https://buy.stripe.com/aFa5kD4l63fi67U5sSfYY03",
};

export const STRIPE_ANNUAL: Record<string, string> = {
  "pro-plan": "https://buy.stripe.com/8x2dR918UdTWbsef3sfYY04",
};

export function isStripeUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "buy.stripe.com";
  } catch {
    return false;
  }
}

export function resolveStripe(
  id: string,
  fallback?: string,
  overrides: Record<string, string> = {},
) {
  const raw = overrides[id] || STRIPE_LINKS[id] || fallback || "";
  return raw && isStripeUrl(raw) ? raw : undefined;
}

export function stripeCheckoutUrl(base: string, productId: string) {
  const url = new URL(base);
  url.searchParams.set("client_reference_id", productId);
  return url.toString();
}
