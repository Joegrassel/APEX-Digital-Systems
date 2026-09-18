import { LumenLogo } from "@/components/landing/logo";
import { NAV_LINKS } from "@/lib/site";

const FOOTER = [
  {
    title: "Product",
    links: NAV_LINKS.map((l) => ({ href: l.href, label: l.label })),
  },
  {
    title: "Company",
    links: [
      { href: "#signup", label: "Careers" },
      { href: "#customers", label: "Customers" },
      { href: "#faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#signup", label: "Privacy" },
      { href: "#signup", label: "Terms" },
      { href: "#signup", label: "DPA" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <LumenLogo />
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Product analytics that read like a brief. Private by default.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-8">
          {FOOTER.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-medium tracking-wide text-subtle uppercase">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.label}`}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors duration-150 hover:text-fg"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-subtle sm:px-6">
          © {new Date().getFullYear()} Lumen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
