import type { FaqItem } from "@/types/event";
import { ChevronDownIcon } from "./icons";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.id}
          className="group rounded-2xl border border-border bg-card shadow-xs transition-colors open:border-primary/40"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground marker:hidden sm:px-6 sm:text-base [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDownIcon className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary" />
          </summary>
          <div className="border-t border-border/70 px-5 pt-3 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
