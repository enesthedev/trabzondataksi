"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FaqItem = { q: string; a: string };

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section
      id="sss"
      className="relative bg-[var(--brand-cream)] py-20 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1480px] gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-10">
        <div>
          <div className="eyebrow mb-5 text-[var(--brand-muted)]">
            <span className="size-1.5 rounded-full bg-[var(--brand-yellow)]" />
            Sık sorulanlar
          </div>
          <h2 className="text-display text-[clamp(2rem,4vw,3.25rem)] text-balance">
            Kısa{" "}
            <span className="italic font-light">cevaplar</span>,<br />
            uzun değil.
          </h2>
          <p className="mt-6 max-w-sm text-base text-[var(--brand-muted)]">
            Listede cevabı yoksa tek bir tık yeter — telefonu açıp sor. Ayşe
            Abla her zaman santralde.
          </p>
          <a
            href="tel:+905527517061"
            className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-[var(--brand-ink)] px-5 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-ink)] hover:text-[var(--brand-cream)]"
          >
            <span className="font-mono tabular-nums">+90 552 751 70 61</span>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border-b border-[color-mix(in_oklab,var(--brand-ink)_14%,transparent)] last:border-b-0"
            >
              <AccordionTrigger className="group/accordion-trigger py-6 text-left">
                <span className="flex items-start gap-5 pr-6">
                  <span className="font-mono text-[11px] text-[var(--brand-muted)] mt-1.5">
                    /0{i + 1}
                  </span>
                  <span className="text-display-wide text-xl text-[var(--brand-ink)] md:text-2xl">
                    {item.q}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="ml-[52px] max-w-2xl text-base leading-relaxed text-[var(--brand-muted)]">
                  {item.a}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
