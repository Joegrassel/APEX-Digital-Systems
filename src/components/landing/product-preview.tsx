const SESSIONS = [
  { name: "Maya Chen", event: "Activated workspace", time: "12s", live: true },
  { name: "Kenji Mori", event: "Dropped at billing", time: "1m", live: false },
  { name: "Priya Raman", event: "Invited 3 teammates", time: "4m", live: false },
  { name: "Jonah Ellison", event: "Exported a brief", time: "9m", live: false },
] as const;

const FUNNEL = [
  { label: "Visited", value: "12.4k", width: "100%" },
  { label: "Signed up", value: "8.1k", width: "65%" },
  { label: "Activated", value: "5.4k", width: "44%" },
  { label: "Subscribed", value: "2.9k", width: "23%" },
] as const;

const SPARK = [18, 22, 19, 28, 26, 34, 31, 38, 42, 40, 48, 52, 49, 58, 61];

export function ProductPreview() {
  const sparkPath = toSparkPath(SPARK, 220, 56);

  return (
    <figure className="rounded-2xl bg-surface p-2 shadow-[var(--shadow-elevated)]">
      <figcaption className="sr-only">
        Product preview of a live Lumen workspace showing recent sessions, an
        activation funnel converting at 23.4 percent, and weekly activation up
        18.2 percent.
      </figcaption>
      <div className="overflow-hidden rounded-xl border border-border bg-bg" aria-hidden="true">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            <span className="text-xs font-medium text-fg">Live workspace</span>
          </div>
          <span className="text-xs tabular-nums text-subtle">Last 24 hours</span>
        </div>
        <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)]">
          <div className="border-b border-border md:border-b-0 md:border-r">
            <p className="px-4 pt-4 text-xs font-medium tracking-wide text-subtle uppercase">
              Sessions
            </p>
            <ul className="mt-1 divide-y divide-border">
              {SESSIONS.map((session) => (
                <li key={session.name} className="flex items-center gap-3 px-4 py-3">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-2 text-xs font-medium text-fg"
                    aria-hidden="true"
                  >
                    {initials(session.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-fg">{session.name}</p>
                    <p className="truncate text-xs text-muted">{session.event}</p>
                  </div>
                  <span className="text-xs tabular-nums text-subtle">{session.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 p-4 sm:p-5">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-subtle uppercase">
                  Activation funnel
                </p>
                <p className="text-xs tabular-nums text-muted">23.4% convert</p>
              </div>
              <ul className="mt-4 space-y-3">
                {FUNNEL.map((step) => (
                  <li key={step.label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-muted">{step.label}</span>
                      <span className="tabular-nums text-fg">{step.value}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
                      <div
                        className="h-full origin-left rounded-full bg-accent"
                        style={{ width: step.width }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs font-medium tracking-wide text-subtle uppercase">
                  Weekly activation
                </p>
                <p className="text-xs tabular-nums text-success">+18.2%</p>
              </div>
              <svg
                viewBox="0 0 220 56"
                className="mt-3 h-14 w-full"
                role="img"
                aria-label="Weekly activation trending up 18.2 percent"
              >
                <path
                  d={sparkPath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function toSparkPath(values: number[], width: number, height: number) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values
    .map((value, i) => {
      const x = (i / (values.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 4) - 2;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}
