import { createFileRoute, Link } from "@tanstack/react-router";
import { CircuitRule, TerminalLine } from "@/components/shop/brand";
import { CoverImage } from "@/components/shop/cover-image";
import { ShopShell } from "@/components/shop/shell";
import { Button } from "@/components/ui/button";
import { SEED_PRODUCTS, formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/free")({ component: FreePage });

const FREE_URL = "https://apex-digital-systems.grok.me/free";

// Each free file points at the paid kit it leads into. Prices come from the
// catalog so this page can never disagree with the shelf.
const OFFERS = [
  {
    freeId: "realtor-ideas",
    kitId: "real-estate",
    hook: "Your listings get 12 likes.",
    pitch: "Five ideas. Not the templates. The kit is what you actually post.",
    group: "Realtor Facebook groups",
    caption: `Five post ideas you can actually publish this week — listing, market update, stories, and a LinkedIn cover.\n\nFree file. No email wall.\n\n${FREE_URL}`,
  },
  {
    freeId: "clinic-audit",
    kitId: "clinic",
    hook: "Pretty grid. Empty books.",
    pitch: "Score the grid. The kit is the posts that fill the holes.",
    group: "Clinic / med-spa groups",
    caption: `A 10-point Instagram audit for aesthetic clinics. Print it, score the grid, fix the three worst holes.\n\nFree checklist.\n\n${FREE_URL}`,
  },
  {
    freeId: "boutique-calendar",
    kitId: "boutique",
    hook: "You don't have a content team.",
    pitch: "A month of ideas. The kit is the graphics you drop in.",
    group: "Boutique / service brand groups",
    caption: `A month of post ideas for a boutique that doesn't have a content team.\n\nFree calendar. Use it Monday.\n\n${FREE_URL}`,
  },
] as const;

function productById(id: string) {
  return SEED_PRODUCTS.find((product) => product.id === id);
}

function FreePage() {
  return (
    <ShopShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <TerminalLine command="apex_loop --taste" empire="REWARD THEN INVEST" />
        <CircuitRule className="mt-6" />
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-display text-fg sm:text-4xl">
          Taste first. Kit second.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          Take the file. The next button is the zip. Same screen, same second —
          no email, no account.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((offer) => {
            const free = productById(offer.freeId);
            const kit = productById(offer.kitId);
            if (!free || !kit) return null;
            return (
              <li
                key={offer.freeId}
                className="flex flex-col rounded-2xl bg-surface p-2 shadow-[var(--shadow-border)]"
              >
                <div className="overflow-hidden rounded-xl bg-surface-2">
                  <CoverImage
                    product={free}
                    className="aspect-video w-full object-contain bg-surface-2"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                  <h2 className="text-base font-medium text-fg">{free.title}</h2>
                  <p className="mt-1 text-sm text-muted">{offer.hook}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {offer.pitch.replace(
                      "The kit",
                      `The ${formatPrice(kit.price)} kit`,
                    )}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <Button asChild>
                      <Link to="/product/$id" params={{ id: free.id }}>
                        Get it free
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/product/$id" params={{ id: kit.id }}>
                        {kit.title} — {formatPrice(kit.price)}
                      </Link>
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <section className="mt-16">
          <p className="font-mono text-xs text-primary">$ apex_loop --share</p>
          <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-display text-fg sm:text-3xl">
            Copy a caption. Post it.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Facebook groups first. One post per group. Don't dump all three in
            the same thread.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {OFFERS.map((offer) => (
              <li
                key={offer.freeId}
                className="rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)]"
              >
                <h3 className="text-sm font-medium text-fg">{offer.group}</h3>
                <pre className="mt-3 font-mono text-xs leading-relaxed whitespace-pre-wrap text-muted">
                  {offer.caption}
                </pre>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </ShopShell>
  );
}
