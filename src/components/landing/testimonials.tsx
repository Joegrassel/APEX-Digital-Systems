import { TESTIMONIALS } from "@/lib/site";

export function Testimonials() {
  return (
    <section
      id="customers"
      className="scroll-mt-20 border-y border-border bg-surface"
      aria-labelledby="customers-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">
            Customers
          </p>
          <h2
            id="customers-heading"
            className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
          >
            The first analytics tool people actually open.
          </h2>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <li
              key={item.name}
              className="flex flex-col rounded-xl bg-bg p-6 shadow-[var(--shadow-border)]"
            >
              <figure className="flex flex-1 flex-col">
                <blockquote className="flex-1 font-display text-lg leading-snug tracking-tight text-fg">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className="flex size-10 items-center justify-center rounded-full bg-surface-2 text-xs font-medium text-fg"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-fg">{item.name}</p>
                    <p className="text-xs text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
