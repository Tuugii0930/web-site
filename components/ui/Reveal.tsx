"use client";

import { useRef, type ReactNode } from "react";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/gsap";

interface RevealProps {
  children: ReactNode;
  /** "up" fades and lifts text; "image" wipes an image in with a clip-path. */
  variant?: "up" | "image";
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal driven by GSAP ScrollTrigger.
 * The wrapper is animated by GSAP only; children may use Framer Motion
 * on their own elements.
 */
export function Reveal({ children, variant = "up", delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, () => {
    const el = ref.current;
    if (!el) return;
    const trigger = { trigger: el, start: "top 88%", once: true };
    if (variant === "image") {
      gsap.fromTo(
        el,
        { clipPath: "inset(0 0 100% 0)", scale: 1.04 },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 1.3,
          delay,
          ease: "power3.out",
          scrollTrigger: trigger,
        },
      );
    } else {
      gsap.fromTo(
        el,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay,
          ease: "power3.out",
          scrollTrigger: trigger,
        },
      );
    }
  }, [variant, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
