"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/components/LocaleProvider";
import { ROOM_CATEGORIES } from "@/lib/virtual-tour-data";
import { cn } from "@/lib/utils";
import type { RoomCategory } from "@/types";

interface Props {
  selected: RoomCategory;
  onSelect: (category: RoomCategory) => void;
}

/** Room category chips. Names come from the localized rooms list. */
export function RoomCategorySelector({ selected, onSelect }: Props) {
  const { t } = useLocale();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = ROOM_CATEGORIES.indexOf(selected);
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % ROOM_CATEGORIES.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + ROOM_CATEGORIES.length) % ROOM_CATEGORIES.length;
    else return;
    e.preventDefault();
    onSelect(ROOM_CATEGORIES[next]);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t.tour.room.categoryLabel}
      onKeyDown={onKeyDown}
      className="flex border border-gold/25 bg-ink/55 backdrop-blur-md"
    >
      {ROOM_CATEGORIES.map((category, i) => {
        const isSelected = category === selected;
        return (
          <button
            key={category}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(category)}
            className={cn(
              "relative h-11 px-4 text-[0.68rem] uppercase tracking-[0.18em] transition-colors",
              isSelected ? "text-ink" : "text-ivory/80 hover:text-gold",
            )}
          >
            {isSelected && (
              <motion.span
                layoutId="tour-active-category"
                className="absolute inset-0 bg-gold"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{t.rooms.items[i].name}</span>
          </button>
        );
      })}
    </div>
  );
}
