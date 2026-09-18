import { ApexLogo } from "@/components/shop/logo";
import { ApexSlogan, CircuitRule } from "@/components/shop/brand";
import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <ApexLogo />
          <CircuitRule className="mt-5" />
          <ApexSlogan className="mt-4" size="sm" />
          <p className="mt-3 font-mono text-xs text-success">$ apex_systems --init</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {">"} status: <span className="text-success">OPERATIONAL</span>
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-5 text-sm text-muted">
          <Link to="/" className="hover:text-primary">
            Shop
          </Link>
          <Link to="/studio" className="hover:text-primary">
            Studio
          </Link>
          <Link to="/library" className="hover:text-primary">
            Library
          </Link>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-4 py-5 font-mono text-xs text-subtle sm:px-6">
        © {new Date().getFullYear()} APEX Digital Systems. Files you upload stay on this device.
      </p>
    </footer>
  );
}
