import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = "lumen.waitlist";

function readWaitlist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function writeWaitlist(emails: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(emails));
}

export function EmailCapture({
  id,
  size = "lg",
  className,
  buttonLabel = "Get started free",
  formLabel = "Email signup",
  describedBy,
}: {
  id: string;
  size?: "md" | "lg";
  className?: string;
  buttonLabel?: string;
  formLabel?: string;
  describedBy?: string;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const errorId = `${id}-error`;
  const statusId = `${id}-status`;
  const done = Boolean(status);
  const describedByValue =
    [error ? errorId : null, describedBy].filter(Boolean).join(" ") || undefined;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("email") ?? "")
      .trim()
      .toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setStatus("");
      setError("Enter a valid work email.");
      return;
    }
    const list = readWaitlist();
    const already = list.includes(value);
    if (!already) writeWaitlist([...list, value]);
    setError("");
    setStatus(
      already
        ? "You’re already on the list."
        : "Check your inbox — you’re on the list.",
    );
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        id={statusId}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          done
            ? "flex min-h-12 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm text-fg"
            : "sr-only",
        )}
      >
        {done ? <Check className="size-4 shrink-0 text-success" aria-hidden="true" /> : null}
        {status}
      </div>
      {done ? null : (
        <form
          onSubmit={onSubmit}
          className="flex w-full flex-col gap-2 sm:flex-row sm:items-start"
          noValidate
          aria-label={formLabel}
        >
          <div className="min-w-0 flex-1">
            <label htmlFor={id} className="sr-only">
              Work email
            </label>
            <Input
              id={id}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="Work email"
              value={email}
              required
              aria-required="true"
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={describedByValue}
              aria-errormessage={error ? errorId : undefined}
              className={cn(
                size === "lg" && "h-12",
                error && "border-danger focus-visible:ring-danger/40",
              )}
            />
            <p
              id={errorId}
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
              className={error ? "mt-1.5 text-xs text-danger" : "sr-only"}
            >
              {error}
            </p>
          </div>
          <Button
            type="submit"
            size={size === "lg" ? "lg" : "default"}
            className="shrink-0 sm:min-w-44"
          >
            {buttonLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </form>
      )}
    </div>
  );
}
