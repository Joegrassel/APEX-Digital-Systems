import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function ApexMark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/mark.png"
      alt=""
      className={cn("h-9 w-auto", className)}
      crossOrigin="anonymous"
    />
  );
}

export function ApexLogo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex items-center transition-opacity duration-150 hover:opacity-80", className)}
      aria-label="APEX Digital Systems home"
    >
      <img
        src="/brand/lockup.png"
        alt="APEX Digital Systems"
        className="h-8 w-auto sm:h-10"
        crossOrigin="anonymous"
      />
    </Link>
  );
}
