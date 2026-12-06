"use client";

import { useEffect, type RefObject } from "react";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CameraPreset } from "@/types";

interface CameraControllerProps {
  preset: CameraPreset;
  controlsRef: RefObject<OrbitControlsImpl>;
  /** Seconds for the camera move. */
  duration?: number;
}

/**
 * Smoothly moves the camera and the orbit target to a preset with GSAP.
 * Re-runs whenever `preset` changes (view switch or scroll intro).
 */
export function CameraController({ preset, controlsRef, duration = 1.8 }: CameraControllerProps) {
  const camera = useThree((s) => s.camera);

  useEffect(() => {
    const controls = controlsRef.current;
    const tl = gsap.timeline({ defaults: { duration, ease: "power3.inOut" } });

    tl.to(
      camera.position,
      { x: preset.position[0], y: preset.position[1], z: preset.position[2] },
      0,
    );
    if (controls) {
      tl.to(
        controls.target,
        {
          x: preset.target[0],
          y: preset.target[1],
          z: preset.target[2],
          onUpdate: () => controls.update(),
        },
        0,
      );
    }
    return () => {
      tl.kill();
    };
  }, [preset, camera, controlsRef, duration]);

  return null;
}
