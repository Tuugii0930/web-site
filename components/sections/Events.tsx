"use client";

import { useLocale } from "@/components/LocaleProvider";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/hotel-data";

export function Events() {
  const { t } = useLocale();

  return (
    <section id="events" aria-labelledby="events-title" className="section-pad bg-surface">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="events-title"
          eyebrow={t.events.eyebrow}
          title={t.events.title}
          lead={t.events.lead}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {t.events.items.map((item, i) => (
            <div key={item.name}>
              <Reveal variant="image" className="aspect-[16/10]">
                <ImageSlot
                  src={IMAGES.events[i]}
                  alt={item.name}
                  slotLabel={IMAGES.events[i].split("/").pop()}
                />
              </Reveal>
              <Reveal>
                <h3 className="mt-6 font-serif text-3xl font-light">{item.name}</h3>
                <p className="mt-2 max-w-md text-sm text-muted">{item.desc}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
