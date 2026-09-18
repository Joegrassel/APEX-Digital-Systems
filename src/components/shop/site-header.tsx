import { useEffect, useId, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { ApexLogo } from "@/components/shop/logo";
import { Button } from "@/components/ui/button";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Shop" },
  { to: "/studio", label: "Studio" },
  { to: "/library", label: "Library" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const cartCount = useShop((s) => s.cart.length);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-bg shadow-[inset_0_-1px_0_0_var(--color-border)]">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <ApexLogo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-md px-3 py-2 text-sm text-muted transition-colors duration-150 hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild className="relative">
            <Link to="/cart" aria-label={cartCount ? `Cart, ${cartCount} items` : "Cart"}>
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount ? (
                <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-fg tabular-nums leading-none">
                  {cartCount}
                </span>
              ) : null}
            </Link>
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-fg md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative size-5" aria-hidden="true">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </span>
          </button>
        </div>
      </div>
      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0 bg-bg"
          onClick={() => setOpen(false)}
        />
        <nav
          id={menuId}
          aria-label="Mobile"
          inert={!open}
          className="relative border-b border-border bg-bg px-4 py-4"
        >
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="flex min-h-11 items-center text-base text-fg"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
