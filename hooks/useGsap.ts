"use client";

import { useLayoutEffect, type RefObject } from "react";
import { gsap, registerGsap } from "@/lib/gsap";

/**
 * Runs `setup` inside a gsap.context scoped to `scope`, and reverts every
 * tween and ScrollTrigger on cleanup. Skips animation if the user prefers
 * reduced motion.
 */
export function useGsap(
  scope: RefObject<HTMLElement>,
  setup: (ctx: gsap.Context) => void,
  deps: unknown[] = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    registerGsap();
    const ctx = gsap.context((self) => setup(self), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
