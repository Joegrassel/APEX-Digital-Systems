import { createFileRoute, Link } from "@tanstack/react-router";
import { ApexSlogan, CircuitRule, TerminalLine } from "@/components/shop/brand";
import { ProductCard } from "@/components/shop/product-card";
import { ShopShell } from "@/components/shop/shell";
import { Button } from "@/components/ui/button";
import { SEED_PRODUCTS } from "@/lib/catalog";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const uploads = useShop((s) => s.uploads);
  const ready = useShop((s) => s.ready);
  const products = [...SEED_PRODUCTS, ...uploads].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <ShopShell>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 pb-14 sm:px-6 sm:pt-16 lg:grid-cols-2">
          <div>
            <TerminalLine command="apex_systems --init" status="OPERATIONAL" empire="BUILDING..." />
            <CircuitRule className="mt-8" />
            <ApexSlogan className="mt-5" size="lg" />
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              APEX Digital Systems — kits, templates, and tools. Buy a pack or
              drop your own files on the shelf.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#catalog">Browse the shop</a>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/studio">Upload an asset</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="/brand/mark.png"
              alt="APEX Digital Systems mountain mark"
              className="h-48 w-auto sm:h-64"
              crossOrigin="anonymous"
            />
          </div>
        </div>
      </section>
      <section id="catalog" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-primary">$ apex_shop --ls</p>
              <h2 className="mt-2 font-display text-2xl font-semibold uppercase tracking-display text-fg sm:text-3xl">
                The shelf
              </h2>
            </div>
            <p className="font-mono text-xs text-subtle">{ready ? `${products.length} files` : ""}</p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ShopShell>
  );
}
