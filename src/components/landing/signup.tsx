import { EmailCapture } from "@/components/landing/email-capture";

export function Signup() {
  return (
    <section id="signup" className="scroll-mt-20" aria-labelledby="signup-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="rounded-2xl bg-surface px-6 py-12 shadow-[var(--shadow-border)] sm:px-12 sm:py-16">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">
              Get started
            </p>
            <h2
              id="signup-heading"
              className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
            >
              Put a story on your next release.
            </h2>
            <p id="signup-hint" className="mt-4 text-base leading-relaxed text-muted">
              Join the waitlist and we’ll open a workspace the same day. Free
              until you outgrow 10k events.
            </p>
            <EmailCapture
              id="footer-email"
              className="mt-8 text-left"
              buttonLabel="Join the waitlist"
              formLabel="Join the waitlist"
              describedBy="signup-hint"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
