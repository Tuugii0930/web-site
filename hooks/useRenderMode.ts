"use client";

import { useCallback, useEffect, useState } from "react";
import type { RenderMode, StaticReason } from "@/types";

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function isLowPerformance(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 2;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection?.saveData;
  return (smallScreen && coarse) || lowMemory || fewCores || Boolean(saveData);
}

/**
 * Decides whether to render the live 3D scene or a static image.
 * `forceWebGL()` lets the user opt in on devices we auto-downgraded.
 * `reportError()` switches to static when the 3D scene crashes.
 */
export function useRenderMode() {
  const [mode, setMode] = useState<RenderMode>("checking");
  const [reason, setReason] = useState<StaticReason | null>(null);

  useEffect(() => {
    if (!hasWebGL()) {
      setReason("no-webgl");
      setMode("static");
    } else if (isLowPerformance()) {
      setReason("low-power");
      setMode("static");
    } else {
      setMode("webgl");
    }
  }, []);

  const forceWebGL = useCallback(() => {
    if (hasWebGL()) {
      setReason(null);
      setMode("webgl");
    }
  }, []);

  const reportError = useCallback(() => {
    setReason("error");
    setMode("static");
  }, []);

  return { mode, reason, forceWebGL, reportError };
}
