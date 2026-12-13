import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border bg-white overflow-hidden transition-colors",
              isOpen
                ? "border-[#0F4C5C]/45 shadow-[0_14px_30px_-18px_rgba(15,76,92,0.22)]"
                : "border-[#E6DFD3] hover:border-[#0F4C5C]/25",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FBF9F5]"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#132A2E]">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                  isOpen ? "bg-[#0F4C5C] text-white" : "bg-[#F2EDE4] text-[#0F4C5C]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#E6DFD3]/70 bg-white px-6 py-5 text-sm sm:text-base text-[#4B6369] leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
