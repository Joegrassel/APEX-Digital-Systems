import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog";
import { formatPrice } from "@/lib/catalog";
import { CoverImage } from "@/components/shop/cover-image";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group block rounded-2xl bg-surface p-2 shadow-[var(--shadow-border)] transition-shadow duration-fast ease-out-smooth hover:shadow-[var(--shadow-elevated)]"
    >
      <div className="overflow-hidden rounded-xl bg-surface-2">
        <CoverImage
          product={product}
          className="aspect-video w-full object-contain bg-surface-2 transition-transform duration-fast ease-out-smooth group-hover:scale-105"
        />
      </div>
      <div className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-fg">{product.title}</p>
          <p className="mt-0.5 text-xs text-subtle">{product.category}</p>
        </div>
        <p className="shrink-0 text-sm tabular-nums text-primary">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
