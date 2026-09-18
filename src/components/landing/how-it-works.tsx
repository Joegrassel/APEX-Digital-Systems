import { STEPS } from "@/lib/site";

export function HowItWorks() {
  return (
    <section
      id="product"
      className="scroll-mt-20 border-y border-border bg-surface"
      aria-labelledby="product-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">
            Product
          </p>
          <h2
            id="product-heading"
            className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
          >
            From snippet to story in an afternoon.
          </h2>
        </div>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map((step) => (
            <li key={step.n} className="relative">
              <span
                className="font-display text-4xl tracking-tight text-subtle/50"
                aria-hidden="true"
              >
                {step.n}
              </span>
              <h3 className="mt-4 text-lg font-medium text-fg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
