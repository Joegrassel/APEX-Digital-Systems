import { LOGOS } from "@/lib/site";

export function LogoCloud() {
  return (
    <section aria-labelledby="trusted-heading" className="border-y border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-12">
        <p
          id="trusted-heading"
          className="text-center text-xs font-medium tracking-eyebrow text-subtle uppercase"
        >
          Trusted by product teams who outgrew the spreadsheet
        </p>
        <ul className="grid grid-cols-2 gap-y-5 sm:grid-cols-3 md:grid-cols-6">
          {LOGOS.map((name) => (
            <li
              key={name}
              className="flex items-center justify-center font-display text-lg tracking-tight text-muted/80"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
