import { useEffect, useState } from "react";
import type { Product } from "@/lib/catalog";
import { resolveCover } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export function CoverImage({
  product,
  className,
  sizes,
}: {
  product: Product;
  className?: string;
  sizes?: string;
}) {
  const [src, setSrc] = useState(product.coverUrl ?? "");

  useEffect(() => {
    let live = true;
    if (product.coverUrl) {
      setSrc(product.coverUrl);
      return;
    }
    void resolveCover(product).then((url) => {
      if (live) setSrc(url);
    });
    return () => {
      live = false;
    };
  }, [product]);

  if (!src) {
    return <div className={cn("bg-surface-2", className)} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt=""
      sizes={sizes}
      className={cn("object-cover", className)}
      crossOrigin="anonymous"
    />
  );
}
