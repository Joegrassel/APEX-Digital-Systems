import { create } from "zustand";
import { SEED_PRODUCTS, type Product } from "@/lib/catalog";
import { resolveStripe, STRIPE_ANNUAL, stripeCheckoutUrl } from "@/lib/stripe-links";
import {
  dbDeleteProduct,
  dbGetBlob,
  dbGetMeta,
  dbGetUploads,
  dbPutProduct,
  dbSetMeta,
} from "@/lib/shop-db";

type ShopState = {
  ready: boolean;
  uploads: Product[];
  cart: string[];
  library: string[];
  stripeLinks: Record<string, string>;
  hydrate: () => Promise<void>;
  products: () => Product[];
  getProduct: (id: string) => Product | undefined;
  setStripeLink: (id: string, url: string) => Promise<void>;
  addUpload: (input: {
    title: string;
    blurb: string;
    price: number;
    category: Product["category"];
    cover: File;
    file: File;
    stripeUrl?: string;
  }) => Promise<Product>;
  removeUpload: (id: string) => Promise<void>;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  checkout: () => Promise<number>;
  isOwned: (id: string) => boolean;
  download: (id: string) => Promise<void>;
};

export const useShop = create<ShopState>((set, get) => ({
  ready: false,
  uploads: [],
  cart: [],
  library: [],
  stripeLinks: {},

  hydrate: async () => {
    if (typeof indexedDB === "undefined") {
      set({ ready: true });
      return;
    }
    const [uploads, cart, library, stripeLinks] = await Promise.all([
      dbGetUploads(),
      dbGetMeta<string[]>("cart", []),
      dbGetMeta<string[]>("library", []),
      dbGetMeta<Record<string, string>>("stripeLinks", {}),
    ]);
    set({ uploads, cart, library, stripeLinks, ready: true });
  },

  products: () => {
    const { uploads, stripeLinks } = get();
    return [...SEED_PRODUCTS, ...uploads]
      .map((p) => {
        const stripeUrl = resolveStripe(p.id, p.stripeUrl, stripeLinks);
        const stripeAnnualUrl = STRIPE_ANNUAL[p.id] || p.stripeAnnualUrl;
        return {
          ...p,
          ...(stripeUrl ? { stripeUrl } : { stripeUrl: undefined }),
          ...(stripeAnnualUrl ? { stripeAnnualUrl } : {}),
        };
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  },

  getProduct: (id) => get().products().find((p) => p.id === id),

  setStripeLink: async (id, url) => {
    const trimmed = url.trim();
    const next = { ...get().stripeLinks };
    if (!trimmed) delete next[id];
    else next[id] = trimmed;
    set({ stripeLinks: next });
    await dbSetMeta("stripeLinks", next);
  },

  addUpload: async ({ title, blurb, price, category, cover, file, stripeUrl }) => {
    const id = `u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const product: Product = {
      id,
      title,
      blurb,
      price,
      category,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      source: "upload",
      createdAt: Date.now(),
      ...(stripeUrl ? { stripeUrl } : {}),
    };
    await dbPutProduct(product, cover, file);
    set((s) => ({ uploads: [product, ...s.uploads] }));
    return product;
  },

  removeUpload: async (id) => {
    await dbDeleteProduct(id);
    set((s) => ({
      uploads: s.uploads.filter((p) => p.id !== id),
      cart: s.cart.filter((x) => x !== id),
      library: s.library.filter((x) => x !== id),
    }));
    const { cart, library } = get();
    await dbSetMeta("cart", cart);
    await dbSetMeta("library", library);
  },

  addToCart: (id) => {
    const cart = get().cart.includes(id) ? get().cart : [...get().cart, id];
    set({ cart });
    void dbSetMeta("cart", cart);
  },

  removeFromCart: (id) => {
    const cart = get().cart.filter((x) => x !== id);
    set({ cart });
    void dbSetMeta("cart", cart);
  },

  checkout: async () => {
    const items = get().cart.map((id) => get().getProduct(id)).filter(Boolean) as Product[];
    const stripeItems = items.filter((p) => p.stripeUrl && p.price > 0);
    const localIds = items.filter((p) => !p.stripeUrl || p.price <= 0).map((p) => p.id);
    for (const item of stripeItems) {
      if (!item.stripeUrl) continue;
      window.open(stripeCheckoutUrl(item.stripeUrl, item.id), "_blank", "noopener,noreferrer");
    }
    const library = Array.from(new Set([...get().library, ...localIds]));
    set({ library, cart: [] });
    await dbSetMeta("library", library);
    await dbSetMeta("cart", []);
    return stripeItems.length;
  },

  isOwned: (id) => get().library.includes(id),

  download: async (id) => {
    const product = get().getProduct(id);
    if (!product) return;
    let href = product.fileUrl;
    if (product.source === "upload") {
      const blob = await dbGetBlob(`${id}:file`);
      if (!blob) return;
      href = URL.createObjectURL(blob);
    }
    if (!href) return;
    const a = document.createElement("a");
    a.href = href;
    a.download = product.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (product.source === "upload") {
      setTimeout(() => URL.revokeObjectURL(href!), 1500);
    }
  },
}));

const coverUrls = new Map<string, string>();

export async function resolveCover(product: Product): Promise<string> {
  if (product.coverUrl) return product.coverUrl;
  const cached = coverUrls.get(product.id);
  if (cached) return cached;
  const blob = await dbGetBlob(`${product.id}:cover`);
  if (!blob) return "";
  const url = URL.createObjectURL(blob);
  coverUrls.set(product.id, url);
  return url;
}
