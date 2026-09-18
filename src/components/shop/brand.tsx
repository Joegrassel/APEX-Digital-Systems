import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function CircuitRule({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 10"
      fill="none"
      aria-hidden="true"
      className={cn("h-2.5 w-44 text-primary", className)}
    >
      <line x1="5" y1="5" x2="215" y2="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5" cy="5" r="3.2" fill="currentColor" />
      <circle cx="215" cy="5" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function TerminalLine({
  command,
  status,
  empire,
  className,
}: {
  command: string;
  status?: string;
  empire?: string;
  className?: string;
}) {
  return (
    <div className={cn("font-mono text-xs", className)}>
      <p className="text-success">$ {command}</p>
      {status ? (
        <p className="mt-1 text-fg">
          <span className="text-muted">{">"} status:</span>{" "}
          <span className="text-success">{status}</span>
        </p>
      ) : null}
      {empire ? (
        <p className="mt-1 text-fg">
          <span className="text-muted">{">"} empire:</span>{" "}
          <span className="text-primary">{empire}</span>
          {empire.includes("...") ? <span className="terminal-cursor ml-1" aria-hidden="true" /> : null}
        </p>
      ) : null}
    </div>
  );
}

export function ApexSlogan({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  return (
    <p
      className={cn(
        "font-display font-semibold uppercase leading-none tracking-display text-fg",
        size === "sm" && "text-lg",
        size === "md" && "text-3xl sm:text-4xl",
        size === "lg" && "text-4xl sm:text-5xl",
        className,
      )}
    >
      Automate <span className="text-primary">or be</span> automated
    </p>
  );
}

export function PageKicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs tracking-eyebrow text-primary uppercase">{children}</p>;
}
