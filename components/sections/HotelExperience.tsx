"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Box, Layers, BedDouble, type LucideIcon } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useGsap } from "@/hooks/useGsap";
import { useInViewOnce } from "@/hooks/useInView";
import { useRenderMode } from "@/hooks/useRenderMode";
import { ScrollTrigger } from "@/lib/gsap";
import { IMAGES } from "@/lib/hotel-data";
import { cn } from "@/lib/utils";
import type { SceneView } from "@/types";

// Lazy-loaded, client-only: three.js is not in the initial bundle.
const HotelScene = dynamic(() => import("@/components/3d/HotelScene"), { ssr: false });

const VIEWS: { id: SceneView; icon: LucideIcon }[] = [
  { id: "exterior", icon: Box },
  { id: "floor", icon: Layers },
  { id: "room", icon: BedDouble },
];

export function HotelExperience() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const near = useInViewOnce(stageRef, "300px");
  const { mode, reason, forceWebGL, reportError } = useRenderMode();
  const [view, setView] = useState<SceneView>("exterior");
  const [active, setActive] = useState(false);

  // GSAP ScrollTrigger decides when the camera dollies in from the intro position.
  useGsap(sectionRef, () => {
    if (!stageRef.current) return;
    ScrollTrigger.create({
      trigger: stageRef.current,
      start: "top 70%",
      once: true,
      onEnter: () => setActive(true),
    });
  });

  const reasonText =
    reason === "no-webgl"
      ? t.experience.fallbackNoWebgl
      : reason === "error"
        ? t.experience.fallbackError
        : t.experience.fallbackLowPower;

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="section-pad bg-surface"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="experience-title"
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          lead={t.experience.body}
        />

        <div
          role="tablist"
          aria-label={t.experience.viewsLabel}
          className="mt-12 flex flex-wrap gap-3"
        >
          {VIEWS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={view === id}
              onClick={() => setView(id)}
              className={cn(
                "relative flex items-center gap-2 px-5 py-3 text-[0.7rem] uppercase tracking-[0.2em] transition-colors",
                view === id ? "text-ink" : "text-ivory/80 hover:text-ivory",
              )}
            >
              {view === id && (
                <motion.span
                  layoutId="view-pill"
                  className="absolute inset-0 bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <Icon size={15} aria-hidden />
                {t.experience.views[id]}
              </span>
            </button>
          ))}
        </div>

        <div
          ref={stageRef}
          className="relative mt-6 aspect-[4/5] w-full overflow-hidden border border-gold/15 bg-ink sm:aspect-[16/10]"
        >
          {mode === "webgl" && near ? (
            <HotelScene
              view={view}
              active={active}
              loadingLabel={t.experience.loading}
              placeholderBadge={t.experience.placeholderBadge}
              ariaLabel={t.experience.sceneLabel}
              onCanvasError={reportError}
            />
          ) : mode === "static" ? (
            <>
              <ImageSlot
                src={IMAGES.experience}
                alt={t.experience.sceneLabel}
                slotLabel="exterior-static.jpg"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-ink via-ink/85 to-transparent p-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">{t.experience.fallbackTitle}</p>
                  <p className="mt-2 max-w-md text-sm text-muted">{reasonText}</p>
                </div>
                {reason !== "no-webgl" && (
                  <Button variant="ghost" onClick={forceWebGL}>
                    {t.experience.loadAnyway}
                  </Button>
                )}
              </div>
            </>
          ) : null}

          {mode === "webgl" && (
            <p className="pointer-events-none absolute bottom-4 left-4 text-[0.65rem] uppercase tracking-luxe text-muted">
              {t.experience.hint}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
