"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { ImageSlot } from "@/components/ui/ImageSlot";

interface RoomCardProps {
  name: string;
  desc: string;
  cover: string;
  onExplore: () => void;
}

export function RoomCard({ name, desc, cover, onExplore }: RoomCardProps) {
  const { t } = useLocale();

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex flex-col border border-gold/10 bg-surface"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105">
          <ImageSlot src={cover} alt={name} slotLabel={cover.split("/").pop()} />
        </div>
        <span className="absolute left-4 top-4 border border-gold/50 bg-ink/80 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-gold">
          {t.common.pendingBadge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-3xl font-light">{name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{desc}</p>
        <button
          type="button"
          onClick={onExplore}
          className="mt-6 inline-flex items-center gap-2 self-start text-[0.72rem] uppercase tracking-[0.22em] text-gold transition-colors hover:text-ivory"
        >
          {t.rooms.explore}
          <ArrowUpRight size={16} aria-hidden />
        </button>
      </div>
    </motion.article>
  );
}
