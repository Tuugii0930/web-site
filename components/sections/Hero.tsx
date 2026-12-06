"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";
import { IMAGES } from "@/lib/hotel-data";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // GSAP parallax acts on the background wrapper only. Framer Motion animates
  // the text below, so the two libraries never touch the same element.
  useGsap(sectionRef, () => {
    if (!bgRef.current || !sectionRef.current) return;
    gsap.to(bgRef.current, {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden"
    >
      <div ref={bgRef} className="absolute inset-x-0 -top-[8%] h-[116%]" aria-hidden>
        <ImageSlot src={IMAGES.hero} alt="" priority slotLabel="Hero · hero.jpg" />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 pb-24 md:px-12 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="eyebrow"
        >
          {t.hero.eyebrow}
        </motion.p>
        <h1 className="mt-6 font-serif font-light leading-[0.95]">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            className="block text-[2.75rem] sm:text-7xl lg:text-[7rem]"
          >
            {t.hero.title}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
            className="mt-2 block text-2xl italic text-gold sm:text-4xl lg:text-5xl"
          >
            {t.hero.subtitle}
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease }}
          className="mt-8 max-w-xl text-base text-ivory/80 md:text-lg"
        >
          {t.hero.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button href="#rooms">{t.hero.cta}</Button>
          <Button href="#experience" variant="ghost">
            {t.hero.ctaSecondary}
          </Button>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label={t.hero.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-1 text-[0.6rem] uppercase tracking-luxe text-muted md:flex"
      >
        {t.hero.scroll}
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
