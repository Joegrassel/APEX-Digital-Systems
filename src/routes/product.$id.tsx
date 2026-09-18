import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/shell";
import { CircuitRule } from "@/components/shop/brand";
import { CoverImage } from "@/components/shop/cover-image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/catalog";
import { stripeCheckoutUrl } from "@/lib/stripe-links";
import { useShop } from "@/lib/shop-store";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = Route.useParams();
  const product = useShop((s) => s.getProduct(id));
  const owned = useShop((s) => s.isOwned(id));
  const inCart = useShop((s) => s.cart.includes(id));
  const addToCart = useShop((s) => s.addToCart);
  const download = useShop((s) => s.download);
  const checkout = useShop((s) => s.checkout);

  if (!product) {
    return (
      <ShopShell>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-muted">That file isn’t on the shelf.</p>
          <Button asChild className="mt-6">
            <Link to="/">Back to shop</Link>
          </Button>
        </div>
      </ShopShell>
    );
  }

  const item = product;

  async function buyNow() {
    if (item.stripeUrl) {
      window.open(stripeCheckoutUrl(item.stripeUrl, item.id), "_blank", "noopener,noreferrer");
      return;
    }
    addToCart(item.id);
    await checkout();
    toast("Unlocked. It’s in your library.");
  }

  return (
    <ShopShell>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-start">
        <div className="overflow-hidden rounded-2xl bg-surface p-2 shadow-[var(--shadow-elevated)]">
          <CoverImage product={product} className="aspect-video w-full rounded-xl object-contain bg-surface-2" />
        </div>
        <div>
          <p className="font-mono text-xs text-primary">$ apex_shop --get {product.id}</p>
          <CircuitRule className="mt-4" />
          <p className="mt-4 text-xs font-medium tracking-eyebrow text-muted uppercase">
            {product.category}
            {product.source === "upload" ? " · Your upload" : ""}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-fg">
            {product.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">{product.blurb}</p>
          <p className="mt-6 font-display text-3xl tabular-nums text-primary">
            {formatPrice(product.price)}
          </p>
          <p className="mt-2 text-xs text-subtle">
            {product.stripeUrl
              ? `Secure checkout. ${product.fileName}`
              : `Instant download. ${product.fileName}`}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {owned && !product.stripeUrl ? (
              <Button
                onClick={() => {
                  void download(product.id);
                }}
              >
                Download file
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => {
                    void buyNow();
                  }}
                >
                  {product.stripeUrl
                    ? product.id === "pro-plan"
                      ? "Subscribe monthly — $19"
                      : "Buy with Stripe"
                    : product.price <= 0
                      ? "Get free"
                      : "Buy & download"}
                </Button>
                {product.stripeAnnualUrl ? (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      window.open(
                        stripeCheckoutUrl(product.stripeAnnualUrl as string, product.id),
                        "_blank",
                        "noopener,noreferrer",
                      );
                    }}
                  >
                    Annual — $199
                  </Button>
                ) : null}
                {!product.stripeUrl ? (
                  <Button
                    variant="secondary"
                    disabled={inCart}
                    onClick={() => {
                      addToCart(product.id);
                      toast("Added to cart");
                    }}
                  >
                    {inCart ? "In cart" : "Add to cart"}
                  </Button>
                ) : null}
              </>
            )}
          </div>
          <p className="mt-6 max-w-md text-xs leading-relaxed text-subtle">
            {product.stripeUrl
              ? "Checkout uses your live Stripe payment links."
              : "Uploads deliver instantly on this device."}
          </p>
        </div>
      </div>
    </ShopShell>
  );
}
