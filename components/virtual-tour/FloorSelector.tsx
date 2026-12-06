"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/components/LocaleProvider";
import { cn, format } from "@/lib/utils";

interface Props {
  count: number;
  /** Zero-based index of the selected floor. */
  selected: number;
  onSelect: (index: number) => void;
}

/** Vertical floor list (top floor first). ArrowUp/ArrowDown change the floor. */
export function FloorSelector({ count, selected, onSelect }: Props) {
  const { t } = useLocale();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const indices = Array.from({ length: count }, (_, i) => count - 1 - i);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = selected;
    if (e.key === "ArrowUp") next = Math.min(count - 1, selected + 1);
    else if (e.key === "ArrowDown") next = Math.max(0, selected - 1);
    else return;
    e.preventDefault();
    onSelect(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t.tour.floors.selectorLabel}
      onKeyDown={onKeyDown}
      className="flex flex-col border border-gold/25 bg-ink/55 backdrop-blur-md"
    >
      {indices.map((index) => {
        const isSelected = index === selected;
        const label = format(t.tour.floors.floorLabel, { n: index + 1 });
        return (
          <button
            key={index}
            ref={(el) => {
              refs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={label}
            title={label}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(index)}
            className={cn(
              "relative flex h-11 w-11 items-center justify-center font-serif text-lg transition-colors",
              isSelected ? "text-ink" : "text-ivory/80 hover:text-gold",
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="tour-active-floor"
                className="absolute inset-0 bg-gold"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{index + 1}</span>
          </button>
        );
      })}
    </div>
  );
}
