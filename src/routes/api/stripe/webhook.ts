import { createFileRoute } from "@tanstack/react-router";
import { handleStripeWebhook } from "@/lib/stripe-webhook.server";

export const Route = createFileRoute("/api/stripe/webhook")({
  server: {
    handlers: {
      GET: ({ request }) => handleStripeWebhook(request),
      POST: ({ request }) => handleStripeWebhook(request),
    },
  },
});
