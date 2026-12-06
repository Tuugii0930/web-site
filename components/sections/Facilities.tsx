"use client";

import { Dumbbell, Flame, Sparkles, Waves, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useLocale } from "@/components/LocaleProvider";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMAGES } from "@/lib/hotel-data";

// Order matches the dictionary: pool, fitness, SPA, sauna.
const ICONS: LucideIcon[] = [Waves, Dumbbell, Sparkles, Flame];

export function Facilities() {
  const { t } = useLocale();

  return (
    <section id="facilities" aria-labelledby="facilities-title" className="section-pad">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="facilities-title"
          eyebrow={t.facilities.eyebrow}
          title={t.facilities.title}
          lead={t.facilities.lead}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.facilities.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="border border-gold/10 bg-surface"
                >
                  <div className="aspect-[4/5]">
                    <ImageSlot
                      src={IMAGES.facilities[i]}
                      alt={item.name}
                      slotLabel={IMAGES.facilities[i].split("/").pop()}
                    />
                  </div>
                  <div className="p-6">
                    <Icon size={22} className="text-gold" aria-hidden />
                    <h3 className="mt-4 font-serif text-2xl font-light">{item.name}</h3>
                    <p className="mt-2 text-sm text-muted">{item.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
