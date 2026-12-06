"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLocale } from "@/components/LocaleProvider";
import { RoomCard } from "@/components/rooms/RoomCard";
import { RoomDialog } from "@/components/rooms/RoomDialog";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/hotel-data";

export function Rooms() {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);
  const current = openIndex !== null ? t.rooms.items[openIndex] : null;

  return (
    <section id="rooms" aria-labelledby="rooms-title" className="section-pad">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="rooms-title"
          eyebrow={t.rooms.eyebrow}
          title={t.rooms.title}
          lead={t.rooms.lead}
        />
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {t.rooms.items.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.1}>
              <RoomCard
                name={room.name}
                desc={room.desc}
                cover={IMAGES.rooms[i][0]}
                onExplore={() => setOpenIndex(i)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && openIndex !== null && (
          <RoomDialog
            key={openIndex}
            name={current.name}
            desc={current.desc}
            images={IMAGES.rooms[openIndex]}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
