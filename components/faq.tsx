"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Item = { q: string; a: string };

export function Faq({ items }: { items: Item[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-line">
      {items.map((item, index) => (
        <AccordionItem
          key={item.q}
          value={`faq-${index}`}
          className="border-line"
        >
          <AccordionTrigger className="min-h-14 py-4 text-left font-medium">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
