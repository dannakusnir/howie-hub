"use client";

import { motion } from "framer-motion";
import { useId, useState } from "react";
import KineticHeadline from "./KineticHeadline";
import type { FAQ } from "./FAQSchema";

/**
 * Visible FAQ accordion. Takes the same array that feeds FAQSchema, so the
 * structured data can never drift from what the visitor actually reads.
 */
export default function FAQList({
  faqs,
  title,
  greenWords,
}: {
  faqs: FAQ[];
  title: string;
  greenWords: string[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section
      id="faq"
      className="relative py-24 md:py-32 px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto">
        <KineticHeadline
          className="text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[0.95] mb-14 text-center"
          greenWords={greenWords}
          as="h2"
        >
          {title}
        </KineticHeadline>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <div
                key={item.q}
                className="bg-[#080808] border border-white/8 hover:border-green/30 rounded-2xl overflow-hidden transition-colors"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 text-left px-6 md:px-8 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-green rounded-2xl"
                  >
                    <span className="text-lg font-black text-white tracking-tight leading-snug">
                      {item.q}
                    </span>
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      className={`mt-1 shrink-0 text-green transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <path
                        d="M9 2v14M2 9h14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="square"
                      />
                    </svg>
                  </button>
                </h3>
                <motion.div
                  id={panelId}
                  initial={false}
                  animate={
                    isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 md:px-8 pb-6 pt-2 text-text-dim leading-7 max-w-[68ch]">
                    {item.a}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
