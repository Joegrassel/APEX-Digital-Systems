import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/shell";
import { CircuitRule, TerminalLine } from "@/components/shop/brand";
import { CoverImage } from "@/components/shop/cover-image";
import { Button } from "@/components/ui/button";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/library")({ component: LibraryPage });

function LibraryPage() {
  const library = useShop((s) => s.library);
  const getProduct = useShop((s) => s.getProduct);
  const download = useShop((s) => s.download);
  const items = library.map(getProduct).filter((p) => Boolean(p));

  return (
    <ShopShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <TerminalLine
          command="apex_library --ls"
          status={items.length ? "OPERATIONAL" : "EMPTY"}
        />
        <CircuitRule className="mt-6" />
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-display text-fg sm:text-4xl">
          Files you own.
        </h1>
        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-surface px-6 py-12 text-center shadow-[var(--shadow-border)]">
            <p className="text-sm text-muted">Nothing unlocked yet.</p>
            <Button asChild className="mt-6">
              <Link to="/">Browse the shop</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {items.map((product) => (
              <li
                key={product!.id}
                className="flex gap-4 rounded-2xl bg-surface p-3 shadow-[var(--shadow-border)]"
              >
                <CoverImage
                  product={product!}
                  className="size-20 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-fg">{product!.title}</p>
                  <p className="mt-0.5 truncate text-xs text-subtle">{product!.fileName}</p>
                  <Button
                    size="sm"
                    className="mt-3"
                    onClick={() => {
                      void download(product!.id);
                    }}
                  >
                    Download
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ShopShell>
  );
}
