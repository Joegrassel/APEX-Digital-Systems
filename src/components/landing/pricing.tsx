import { useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [billingNotice, setBillingNotice] = useState("");

  function selectMonthly() {
    setAnnual(false);
    setBillingNotice("Showing monthly prices.");
  }

  function selectAnnual() {
    setAnnual(true);
    setBillingNotice("Showing annual prices, 20 percent off.");
  }

  return (
    <section id="pricing" className="scroll-mt-20" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">
              Pricing
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
            >
              Start free. Scale when the story is useful.
            </h2>
          </div>
          <div
            className="inline-flex rounded-full bg-surface p-1 shadow-[var(--shadow-border)]"
            role="radiogroup"
            aria-label="Billing period"
          >
            <Toggle
              active={!annual}
              describedBy="billing-monthly-desc"
              onClick={selectMonthly}
            >
              Monthly
            </Toggle>
            <Toggle
              active={annual}
              describedBy="billing-annual-desc"
              onClick={selectAnnual}
            >
              Annual
              <span className="ml-1.5 text-xs font-medium text-subtle" aria-hidden="true">
                -20%
              </span>
            </Toggle>
          </div>
        </div>
        <div className="sr-only">
          <p id="billing-monthly-desc">
            Pay month to month. Listed prices are per month.
          </p>
          <p id="billing-annual-desc">
            Save 20 percent. Billed once a year. Listed prices are per month.
          </p>
          <p role="status" aria-live="polite" aria-atomic="true">
            {billingNotice}
          </p>
        </div>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <li
                key={plan.id}
                className={cn(
                  "flex flex-col rounded-2xl p-6 sm:p-7",
                  plan.featured
                    ? "bg-fg text-bg"
                    : "bg-surface text-fg shadow-[var(--shadow-border)]",
                )}
                aria-labelledby={`plan-${plan.id}`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 id={`plan-${plan.id}`} className="text-lg font-medium">
                    {plan.name}
                  </h3>
                  {plan.featured ? (
                    <span className="rounded-full bg-bg/10 px-2.5 py-0.5 text-xs font-medium">
                      Most teams
                    </span>
                  ) : null}
                </div>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    plan.featured ? "text-bg/70" : "text-muted",
                  )}
                >
                  {plan.blurb}
                </p>
                <p
                  className="mt-6 flex items-end gap-1"
                  aria-label={`${price} dollars per month`}
                >
                  <span className="font-display text-5xl tracking-tight tabular-nums">
                    ${price}
                  </span>
                  <span
                    className={cn(
                      "mb-1.5 text-sm",
                      plan.featured ? "text-bg/70" : "text-muted",
                    )}
                  >
                    / mo
                  </span>
                </p>
                <p
                  className={cn(
                    "text-xs",
                    plan.featured ? "text-bg/60" : "text-subtle",
                  )}
                >
                  {plan.monthly === 0
                    ? "Forever free under the cap"
                    : annual
                      ? "Billed annually"
                      : "Billed monthly"}
                </p>
                <Button
                  asChild
                  variant={plan.featured ? "secondary" : "default"}
                  className={cn(
                    "mt-6 w-full",
                    plan.featured &&
                      "bg-bg text-fg hover:bg-bg/90 shadow-none",
                  )}
                >
                  <a href="#signup">{plan.cta}</a>
                </Button>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                  {plan.features.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          plan.featured ? "text-bg/80" : "text-muted",
                        )}
                        aria-hidden="true"
                      />
                      <span className={plan.featured ? "text-bg/90" : "text-muted"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Toggle({
  active,
  onClick,
  describedBy,
  children,
}: {
  active: boolean;
  onClick: () => void;
  describedBy: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      aria-describedby={describedBy}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-150",
        active ? "bg-fg text-bg" : "text-muted hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
