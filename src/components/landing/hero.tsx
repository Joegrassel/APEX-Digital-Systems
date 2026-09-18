import { EmailCapture } from "@/components/landing/email-capture";
import { ProductPreview } from "@/components/landing/product-preview";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:pt-28 lg:pb-28">
        <div>
          <p className="rise-in text-xs font-medium tracking-eyebrow text-muted uppercase">
            Privacy-first analytics
          </p>
          <h1
            id="hero-heading"
            className="rise-in rise-in-1 mt-4 font-display text-4xl leading-tight tracking-tight text-fg sm:text-5xl lg:text-6xl"
          >
            See why they stay. See why they leave.
          </h1>
          <p className="rise-in rise-in-2 mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Lumen turns product events into a narrative you can act on. Private by
            default. Fast from day one. No dashboard graveyard.
          </p>
          <div className="rise-in rise-in-3 mt-8 max-w-lg">
            <EmailCapture
              id="hero-email"
              formLabel="Start free with your work email"
              describedBy="hero-email-hint"
            />
            <p id="hero-email-hint" className="mt-3 text-xs text-subtle">
              Free up to 10k events. No credit card. No cookies.
            </p>
          </div>
          <dl className="rise-in rise-in-4 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            <Stat value="4.2k" label="product teams" />
            <Stat value="2 min" label="to first event" />
            <Stat value="0" label="cookies set" />
          </dl>
        </div>
        <div className="rise-in rise-in-5">
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="mt-1 font-display text-2xl tracking-tight text-fg tabular-nums">
        {value}
      </dd>
    </div>
  );
}
