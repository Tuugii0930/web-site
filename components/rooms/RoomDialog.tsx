"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { RoomGallery } from "./RoomGallery";

interface RoomDialogProps {
  name: string;
  desc: string;
  images: readonly string[];
  onClose: () => void;
}

export function RoomDialog({ name, desc, images, onClose }: RoomDialogProps) {
  const { t } = useLocale();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={name}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto border border-gold/20 bg-surface p-5 md:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="absolute right-4 top-4 z-10 bg-ink/70 p-2 text-ivory hover:bg-gold hover:text-ink"
        >
          <X size={20} />
        </button>

        <RoomGallery images={images} roomName={name} />

        <div className="mt-8">
          <h3 className="font-serif text-4xl font-light">{name}</h3>
          <p className="mt-3 text-muted">{desc}</p>
          <p className="mt-4 border-l border-gold/50 pl-4 text-sm leading-relaxed text-muted">
            {t.rooms.detailNote}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#contact" onClick={onClose}>
              {t.nav.bookNow}
            </Button>
            <Button variant="ghost" onClick={onClose}>
              {t.common.close}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
