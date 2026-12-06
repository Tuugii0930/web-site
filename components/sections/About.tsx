"use client";

import { useLocale } from "@/components/LocaleProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
        <div className="space-y-6 text-base leading-relaxed text-muted md:text-lg lg:pt-12">
          <Reveal>
            <p>{t.about.body1}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>{t.about.body2}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
