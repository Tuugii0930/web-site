"use client";

import { useLocale } from "@/components/LocaleProvider";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/hotel-data";
import { cn } from "@/lib/utils";

export function Dining() {
  const { t } = useLocale();

  return (
    <section id="dining" aria-labelledby="dining-title" className="section-pad bg-surface">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="dining-title"
          eyebrow={t.dining.eyebrow}
          title={t.dining.title}
          lead={t.dining.lead}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
          {t.dining.items.map((item, i) => (
            <div
              key={item.name}
              className={cn(
                "flex flex-col gap-5",
                i === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-24",
              )}
            >
              <Reveal variant="image" className="aspect-[4/3] md:aspect-[3/2]">
                <ImageSlot
                  src={IMAGES.dining[i]}
                  alt={item.name}
                  slotLabel={IMAGES.dining[i].split("/").pop()}
                />
              </Reveal>
              <Reveal>
                <p className="eyebrow">{item.tag}</p>
                <h3 className="mt-2 font-serif text-3xl font-light md:text-4xl">{item.name}</h3>
                <p className="mt-3 text-sm text-muted">{item.desc}</p>
                <span className="mt-4 inline-block border border-gold/40 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                  {t.common.pendingBadge}
                </span>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
