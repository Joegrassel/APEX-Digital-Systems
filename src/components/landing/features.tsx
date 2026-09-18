import {
  Bell,
  Database,
  Eye,
  Filter,
  Shield,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FEATURES } from "@/lib/site";

const ICONS: Record<(typeof FEATURES)[number]["icon"], LucideIcon> = {
  eye: Eye,
  funnel: Filter,
  shield: Shield,
  zap: Zap,
  bell: Bell,
  database: Database,
};

export function Features() {
  return (
    <section id="features" className="scroll-mt-20" aria-labelledby="features-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
          >
            Built for teams who hate babysitting dashboards.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            Six things Lumen does so you can spend the afternoon shipping, not
            reconciling event names.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = ICONS[feature.icon];
            return (
              <li
                key={feature.title}
                className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] transition-[box-shadow] duration-150 hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-fg)_18%,transparent)]"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-md bg-surface-2 text-fg">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-medium text-fg">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
