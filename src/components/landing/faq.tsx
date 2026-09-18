import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="text-xs font-medium tracking-eyebrow text-muted uppercase">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl tracking-display text-fg sm:text-4xl"
          >
            Straight answers.
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="w-full"
          aria-label="Frequently asked questions"
        >
          {FAQS.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
