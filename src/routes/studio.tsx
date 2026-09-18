import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ShopShell } from "@/components/shop/shell";
import { CircuitRule, TerminalLine } from "@/components/shop/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES, SEED_PRODUCTS, formatPrice, type Category } from "@/lib/catalog";
import { isStripeUrl } from "@/lib/stripe-links";
import { useShop } from "@/lib/shop-store";
import { toast } from "sonner";

export const Route = createFileRoute("/studio")({ component: StudioPage });

const MAX_BYTES = 6 * 1024 * 1024;

function StudioPage() {
  const addUpload = useShop((s) => s.addUpload);
  const uploads = useShop((s) => s.uploads);
  const removeUpload = useShop((s) => s.removeUpload);
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") ?? "").trim();
    const blurb = String(data.get("blurb") ?? "").trim();
    const price = Number(data.get("price") ?? 0);
    const category = String(data.get("category") ?? "Other") as Category;
    const cover = data.get("cover");
    const file = data.get("file");
    if (!title) {
      setError("Give it a name.");
      return;
    }
    if (!(cover instanceof File) || !cover.size) {
      setError("Add a cover image.");
      return;
    }
    if (!(file instanceof File) || !file.size) {
      setError("Add the downloadable file.");
      return;
    }
    if (!cover.type.startsWith("image/")) {
      setError("Cover must be an image.");
      return;
    }
    const stripeRaw = String(data.get("stripeUrl") ?? "").trim();
    if (stripeRaw && !isStripeUrl(stripeRaw)) {
      setError("Stripe link must be a https://buy.stripe.com/ URL.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const product = await addUpload({
        title,
        blurb: blurb || "Uploaded from Studio.",
        price: Number.isFinite(price) ? Math.max(0, price) : 0,
        category: CATEGORIES.includes(category) ? category : "Other",
        cover,
        file,
        ...(stripeRaw ? { stripeUrl: stripeRaw } : {}),
      });
      toast("On the shelf.");
      form.reset();
      void navigate({ to: "/product/$id", params: { id: product.id } });
    } catch {
      setError("Couldn’t save that file. Try a smaller one.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ShopShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <TerminalLine command="apex_studio --init" empire="BUILDING..." />
        <CircuitRule className="mt-6" />
        <h1 className="mt-4 font-display text-3xl font-semibold uppercase tracking-display text-fg sm:text-4xl">
          Put your files on the APEX shelf.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Pick a cover and the file buyers download. Everything stays on this
          phone or computer — nothing is uploaded to a server.
        </p>
        <form
          onSubmit={onSubmit}
          className="mt-10 max-w-xl space-y-5 rounded-2xl bg-surface p-5 shadow-[var(--shadow-border)] sm:p-7"
          aria-label="Upload a digital asset"
          noValidate
        >
          <Field label="Title" htmlFor="title">
            <Input id="title" name="title" required placeholder="August planner pack" />
          </Field>
          <Field label="Short description" htmlFor="blurb">
            <Input id="blurb" name="blurb" placeholder="10 pages, print-ready." />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (USD)" htmlFor="price">
              <Input id="price" name="price" type="number" min={0} step={1} defaultValue={9} />
            </Field>
            <Field label="Category" htmlFor="category">
              <select
                id="category"
                name="category"
                className="flex h-11 w-full rounded-md border border-border bg-surface px-3 text-sm text-fg shadow-[var(--shadow-border)]"
                defaultValue="Other"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Cover image" htmlFor="cover">
            <input
              id="cover"
              name="cover"
              type="file"
              accept="image/*"
              className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-surface-2 file:px-3 file:py-2 file:text-sm file:text-fg"
            />
          </Field>
          <Field label="Downloadable file" htmlFor="file">
            <input
              id="file"
              name="file"
              type="file"
              accept=".pdf,.zip,.png,.jpg,.jpeg,.svg,.webp,application/pdf,image/*"
              className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-surface-2 file:px-3 file:py-2 file:text-sm file:text-fg"
            />
          </Field>
          <Field label="Stripe payment link (optional)" htmlFor="stripeUrl">
            <Input
              id="stripeUrl"
              name="stripeUrl"
              type="url"
              placeholder="https://buy.stripe.com/..."
            />
          </Field>
          <p
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            className={error ? "text-xs text-danger" : "sr-only"}
          >
            {error}
          </p>
          <Button type="submit" disabled={busy} className="w-full">
            {busy ? "Saving…" : "Add to shop"}
          </Button>
        </form>
        <StripeLinksPanel />
        <WebhookPanel />
        {uploads.length ? (
          <div className="mt-14">
            <h2 className="font-display text-2xl tracking-display text-fg">Your uploads</h2>
            <ul className="mt-4 divide-y divide-border">
              {uploads.map((item) => (
                <li key={item.id} className="flex min-h-14 items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm text-fg">{item.title}</p>
                    <p className="text-xs text-subtle">{item.fileName}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      void removeUpload(item.id);
                      toast("Removed");
                    }}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </ShopShell>
  );
}

function StripeLinksPanel() {
  const products = SEED_PRODUCTS.filter((p) => p.price > 0).sort((a, b) => a.title.localeCompare(b.title));
  const getProduct = useShop((s) => s.getProduct);
  const setStripeLink = useShop((s) => s.setStripeLink);
  const live = useShop((s) => s.stripeLinks);

  async function onSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    let saved = 0;
    for (const product of products) {
      const value = String(data.get(product.id) ?? "").trim();
      if (value && !isStripeUrl(value)) {
        toast(`Bad URL on ${product.title}`);
        return;
      }
      const current = getProduct(product.id)?.stripeUrl ?? "";
      if (value !== current) {
        await setStripeLink(product.id, value);
        saved += 1;
      }
    }
    toast(saved ? "Stripe links saved." : "No changes.");
  }

  const wired = products.filter((p) => getProduct(p.id)?.stripeUrl).length;

  return (
    <section className="mt-16 max-w-xl" aria-labelledby="stripe-heading">
      <h2 id="stripe-heading" className="font-display text-2xl tracking-display text-fg">
        Stripe payment links
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {wired} of {products.length} paid files have a live link. Create a Payment Link in Stripe
        (Product → Payment link → copy URL) and paste it here. Kits and Pro are already wired.
      </p>
      <p className="mt-2 font-mono text-xs text-success">
        dashboard.stripe.com/payment-links
      </p>
      <form onSubmit={(e) => void onSave(e)} className="mt-6 space-y-3">
        {products.map((product) => {
          const resolved = getProduct(product.id)?.stripeUrl ?? "";
          return (
            <div key={product.id} className="grid gap-1 sm:grid-cols-[1fr_12rem] sm:items-center sm:gap-3">
              <label htmlFor={`stripe-${product.id}`} className="min-w-0 text-sm text-fg">
                <span className="block truncate">{product.title}</span>
                <span className="text-xs text-subtle">
                  {formatPrice(product.price)}
                  {resolved ? " · live" : " · needs link"}
                </span>
              </label>
              <Input
                id={`stripe-${product.id}`}
                name={product.id}
                type="url"
                defaultValue={live[product.id] ?? resolved}
                placeholder="https://buy.stripe.com/..."
                className="h-9 text-xs"
              />
            </div>
          );
        })}
        <Button type="submit" variant="secondary" className="mt-4">
          Save Stripe links
        </Button>
      </form>
    </section>
  );
}

function WebhookPanel() {
  const [status, setStatus] = useState<{
    configured: boolean;
    received: number;
    events: string[];
  } | null>(null);

  useEffect(() => {
    void fetch("/api/stripe/webhook")
      .then((r) => r.json())
      .then((data) => {
        setStatus({
          configured: Boolean(data.configured),
          received: Number(data.received ?? 0),
          events: Array.isArray(data.events) ? data.events : [],
        });
      })
      .catch(() => setStatus({ configured: false, received: 0, events: [] }));
  }, []);

  return (
    <section className="mt-16 max-w-xl" aria-labelledby="webhook-heading">
      <h2 id="webhook-heading" className="font-display text-2xl tracking-display text-fg">
        Stripe webhooks
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Endpoint: <span className="font-mono text-primary">/api/stripe/webhook</span>
        . Stripe Dashboard → Developers → Webhooks → Add endpoint. Paste the live
        shop URL plus that path. Signing secret goes in{" "}
        <span className="font-mono">STRIPE_WEBHOOK_SECRET</span>.
      </p>
      <p className="mt-3 font-mono text-xs text-success">
        $ status: {status?.configured ? "SECRET SET" : "WAITING ON SECRET"} · events{" "}
        {status?.received ?? 0}
      </p>
      <ul className="mt-4 space-y-1 font-mono text-xs text-subtle">
        {(status?.events.length
          ? status.events
          : [
              "checkout.session.completed",
              "checkout.session.async_payment_succeeded",
              "invoice.paid",
              "customer.subscription.updated",
              "customer.subscription.deleted",
            ]
        ).map((event) => (
          <li key={event}>{">"} {event}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        After payment, point the Payment Link at <span className="font-mono">/thanks</span>.
        Checkouts now send <span className="font-mono">client_reference_id</span> so the
        webhook knows which SKU was paid. Stripe retries reuse the event id as an
        idempotency key — the same event is not fulfilled twice.
      </p>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
