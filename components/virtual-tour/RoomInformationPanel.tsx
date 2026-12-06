"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";

export interface PanelAction {
  label: string;
  onClick: () => void;
}

interface Props {
  eyebrow: string;
  title: string;
  tag?: string;
  body: string;
  note?: string;
  actions?: PanelAction[];
  onClose?: () => void;
}

/** Glass information card. Shows only the text it is given: no invented facts. */
export function RoomInformationPanel({ eyebrow, title, tag, body, note, actions, onClose }: Props) {
  const { t } = useLocale();

  return (
    <motion.aside
      role="region"
      aria-label={title}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative border border-gold/25 bg-ink/70 p-5 backdrop-blur-xl"
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={t.tour.room.closePanel}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center text-muted hover:text-gold"
        >
          <X size={16} aria-hidden />
        </button>
      )}
      <p className="eyebrow">{eyebrow}</p>
      <h3 className="mt-2 pr-8 font-serif text-2xl font-light">{title}</h3>
      {tag && (
        <span className="mt-3 inline-block border border-gold/40 px-2 py-1 text-[0.58rem] uppercase tracking-[0.18em] text-gold">
          {tag}
        </span>
      )}
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
      {note && <p className="mt-3 border-l border-gold/40 pl-3 text-xs text-muted">{note}</p>}
      {actions && actions.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {actions.map((a) => (
            <Button key={a.label} variant="ghost" onClick={a.onClick} className="!px-4 !py-2.5">
              {a.label}
            </Button>
          ))}
        </div>
      )}
    </motion.aside>
  );
}
