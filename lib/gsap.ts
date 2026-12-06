"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single registration point for GSAP plugins.
 *
 * GSAP/Framer Motion rule used across this project:
 *  - GSAP animates scroll-driven effects on dedicated wrapper elements
 *    (parallax backgrounds, reveals, 3D camera).
 *  - Framer Motion animates interactive UI (nav, buttons, cards, dialogs).
 *  - Never animate the same element's transform with both libraries.
 */
let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export { gsap, ScrollTrigger };
