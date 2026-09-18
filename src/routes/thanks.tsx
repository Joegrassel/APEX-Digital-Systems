import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/shell";
import { CircuitRule, TerminalLine } from "@/components/shop/brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/thanks")({ component: ThanksPage });

function ThanksPage() {
  return (
    <ShopShell>
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <TerminalLine command="apex_pay --confirm" empire="PAID" />
        <CircuitRule className="mt-6" />
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-display text-fg">
          Payment received
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Stripe has the charge. A receipt is on the way to the email you used
          at checkout. The webhook records the order so we can fulfill the file.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Set the Payment Link “After payment” URL to this page so buyers land here.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link to="/library">Open library</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/">Back to shop</Link>
          </Button>
        </div>
      </div>
    </ShopShell>
  );
}
