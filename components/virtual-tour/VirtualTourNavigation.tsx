"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BedDouble, Box, Layers, type LucideIcon } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { cn } from "@/lib/utils";
import type { SceneView } from "@/types";

const VIEWS: { id: SceneView; icon: LucideIcon }[] = [
  { id: "exterior", icon: Box },
  { id: "floor", icon: Layers },
  { id: "room", icon: BedDouble },
];

interface Props {
  view: SceneView;
  onChange: (view: SceneView) => void;
  onBack: () => void;
}

/**
 * Tabs for Exterior / Floors / Room with an animated active indicator, plus a
 * back button. Arrow keys, Home and End move between tabs.
 */
export function VirtualTourNavigation({ view, onChange, onBack }: Props) {
  const { t } = useLocale();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const backLabel = view === "room" ? t.tour.backToFloors : t.tour.backToExterior;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const index = VIEWS.findIndex((v) => v.id === view);
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % VIEWS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + VIEWS.length) % VIEWS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = VIEWS.length - 1;
    else return;
    e.preventDefault();
    onChange(VIEWS[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="flex items-center gap-2">
      {view !== "exterior" && (
        <motion.button
          type="button"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          aria-label={backLabel}
          title={backLabel}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/25 bg-ink/55 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
        >
          <ArrowLeft size={18} aria-hidden />
        </motion.button>
      )}

      <div
        role="tablist"
        aria-label={t.tour.navLabel}
        onKeyDown={onKeyDown}
        className="flex border border-gold/25 bg-ink/55 backdrop-blur-md"
      >
        {VIEWS.map(({ id, icon: Icon }, i) => {
          const selected = view === id;
          return (
            <button
              key={id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-label={t.experience.views[id]}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(id)}
              className={cn(
                "relative flex h-11 min-w-11 items-center justify-center gap-2 px-3 text-[0.68rem] uppercase tracking-[0.18em] transition-colors sm:px-4",
                selected ? "text-ink" : "text-ivory/80 hover:text-gold",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="tour-active-view"
                  className="absolute inset-0 bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <Icon size={16} aria-hidden />
                <span className="hidden sm:inline">{t.experience.views[id]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
