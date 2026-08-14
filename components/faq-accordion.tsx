"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  // Index of the open panel; the first is open on load. -1 means all closed.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-sand-300/70 overflow-hidden rounded-2xl border border-sand-300/70 bg-white shadow-soft">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-7"
              >
                <span
                  className={`font-display text-[1.0625rem] font-semibold transition-colors md:text-lg ${
                    isOpen ? "text-ember-500" : "text-sea-900"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? "rotate-45 border-ember-500 text-ember-500"
                      : "border-sand-300 text-sea-600"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    className="size-4"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            {/*
              0fr → 1fr on a grid row animates to the content's natural height,
              which a plain `height: auto` transition can't do. The inner
              wrapper clips the text while the row is collapsing.
            */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="grid transition-[grid-template-rows] duration-350 ease-out motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-3xl px-5 pb-6 leading-relaxed text-ink-soft transition-opacity duration-300 md:px-7 motion-reduce:transition-none ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
