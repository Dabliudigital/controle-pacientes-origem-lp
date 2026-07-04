"use client";

import { useState } from "react";

type FaqItem = {
  pergunta: string;
  resposta: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-card-line border-y border-card-line">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.pergunta}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-semibold text-text">{item.pergunta}</span>
              <span
                className={`shrink-0 font-mono text-lime transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0">
                <p className="text-text-muted">{item.resposta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
