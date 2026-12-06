"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PlusIcon } from "@/components/icons";

type Item = { q: string; a: string };

export function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, bounce: 0, duration: 0.36 };

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-medium transition-colors hover:text-mute"
              >
                {item.q}
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={spring}
                  className="grid size-6 shrink-0 place-items-center text-mute"
                >
                  <PlusIcon className="size-5" />
                </motion.span>
              </button>
            </h3>

            <motion.div
              id={`faq-panel-${index}`}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      height: { type: "spring", bounce: 0, duration: 0.36 },
                      opacity: { duration: 0.18 },
                    }
              }
              aria-hidden={!isOpen}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-5 pr-8 text-sm leading-relaxed text-mute">
                {item.a}
              </p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
