import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="rounded-xl border border-navy/10 bg-white shadow-sm"
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg font-bold text-navy transition-colors hover:text-brand"
              >
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className={`shrink-0 text-brand transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div id={`faq-${item.id}`} className="px-5 pb-5 text-lg text-navy/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}