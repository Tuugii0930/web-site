"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { cn } from "@/lib/utils";

interface RoomGalleryProps {
  images: readonly string[];
  roomName: string;
}

/** Simple accessible image gallery with arrows and thumbnails. */
export function RoomGallery({ images, roomName }: RoomGalleryProps) {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);
  const go = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${roomName}: ${t.rooms.gallery}`}>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <ImageSlot
              src={images[index]}
              alt={`${roomName} ${index + 1}/${images.length}`}
              slotLabel={images[index].split("/").pop()}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t.common.previous}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-ink/70 p-2 text-ivory backdrop-blur hover:bg-gold hover:text-ink"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t.common.next}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-ink/70 p-2 text-ivory backdrop-blur hover:bg-gold hover:text-ink"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-3 flex gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${i + 1} / ${images.length}`}
            aria-current={i === index}
            className={cn(
              "h-1 flex-1 transition-colors",
              i === index ? "bg-gold" : "bg-ivory/20 hover:bg-ivory/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}
