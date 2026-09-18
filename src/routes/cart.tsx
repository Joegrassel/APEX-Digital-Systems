import { createFileRoute, Link } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/shell";
import { CircuitRule, TerminalLine } from "@/components/shop/brand";
import { CoverImage } from "@/components/shop/cover-image";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/catalog";
import { useShop } from "@/lib/shop-store";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const cart = useShop((s) => s.cart);
  const getProduct = useShop((s) => s.getProduct);
  const removeFromCart = useShop((s) => s.removeFromCart);
  const checkout = useShop((s) => s.checkout);
  const items = cart.map(getProduct).filter((p) => Boolean(p));
  const total = items.reduce((sum, p) => sum + (p?.price ?? 0), 0);

  async function onCheckout() {
    const stripeCount = await checkout();
    if (stripeCount) {
      toast(
        stripeCount === 1
          ? "Stripe checkout opened."
          : `${stripeCount} Stripe checkouts opened.`,
      );
    } else {
      toast("Unlocked. Download from your library.");
    }
  }

  return (
    <ShopShell>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <TerminalLine
          command="apex_cart --status"
          status={items.length ? "READY" : "IDLE"}
        />
        <CircuitRule className="mt-6" />
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-display text-fg">
          Your bag
        </h1>
        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-surface px-6 py-12 text-center shadow-[var(--shadow-border)]">
            <p className="text-sm text-muted">Cart is empty.</p>
            <Button asChild className="mt-6">
              <Link to="/">Continue shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-border">
              {items.map((product) => (
                <li key={product!.id} className="flex gap-4 py-4">
                  <CoverImage
                    product={product!}
                    className="size-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-fg">{product!.title}</p>
                    <p className="mt-1 text-sm tabular-nums text-muted">
                      {formatPrice(product!.price)}
                    </p>
                    <button
                      type="button"
                      className="mt-2 text-xs text-subtle hover:text-fg"
                      onClick={() => removeFromCart(product!.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <p className="text-sm text-muted">Total</p>
              <p className="font-display text-2xl tabular-nums text-fg">{formatPrice(total)}</p>
            </div>
            <Button className="mt-6 w-full" onClick={() => void onCheckout()}>
              {items.some((p) => p?.stripeUrl && (p.price ?? 0) > 0)
                ? "Pay with Stripe"
                : "Unlock & download"}
            </Button>
            <p className="mt-3 text-center text-xs text-subtle">
              Stripe items open a live payment link. Free files unlock on this device.
            </p>
          </>
        )}
      </div>
    </ShopShell>
  );
}
