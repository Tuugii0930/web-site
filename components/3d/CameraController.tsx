"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { Vector3 } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { CameraCommand, CameraPreset } from "@/types";

interface CameraControllerProps {
  preset: CameraPreset;
  controlsRef: RefObject<OrbitControlsImpl>;
  /** Imperative commands from the UI: zoom in/out, reset to the current preset. */
  command?: CameraCommand | null;
  /** Seconds for a preset move. Use 0 for prefers-reduced-motion. */
  duration?: number;
}

interface ControlsEvents {
  addEventListener(type: string, listener: () => void): void;
  removeEventListener(type: string, listener: () => void): void;
}

const ZOOM_IN = 0.72;
const ZOOM_OUT = 1.38;

/**
 * Smooth camera moves with GSAP. A user drag cancels any running move so the
 * controls never fight the animation.
 */
export function CameraController({
  preset,
  controlsRef,
  command = null,
  duration = 1.8,
}: CameraControllerProps) {
  const camera = useThree((s) => s.camera);
  const tweenRef = useRef<gsap.core.Timeline | null>(null);
  const presetRef = useRef(preset);
  presetRef.current = preset;

  const moveTo = useCallback(
    (position: [number, number, number], target: [number, number, number] | null, secs: number) => {
      const controls = controlsRef.current;
      tweenRef.current?.kill();
      const tl = gsap.timeline({ defaults: { duration: secs, ease: "power3.inOut" } });
      tl.to(
        camera.position,
        {
          x: position[0],
          y: position[1],
          z: position[2],
          onUpdate: () => controls?.update(),
        },
        0,
      );
      if (controls && target) {
        tl.to(
          controls.target,
          { x: target[0], y: target[1], z: target[2], onUpdate: () => controls.update() },
          0,
        );
      }
      tweenRef.current = tl;
    },
    [camera, controlsRef],
  );

  // Move whenever the preset changes (view switch, preset button, scroll intro).
  useEffect(() => {
    moveTo(preset.position, preset.target, duration);
  }, [preset, duration, moveTo]);

  // Cancel the animation as soon as the user grabs the scene.
  useEffect(() => {
    // three-stdlib types its event map as empty, so the "start" event is
    // typed through a minimal local interface.
    const controls = controlsRef.current as unknown as ControlsEvents | null;
    if (!controls) return;
    const stop = () => tweenRef.current?.kill();
    controls.addEventListener("start", stop);
    return () => {
      controls.removeEventListener("start", stop);
      tweenRef.current?.kill();
    };
  }, [controlsRef]);

  useEffect(() => {
    if (!command) return;
    const controls = controlsRef.current;
    const secs = duration === 0 ? 0 : 0.6;

    if (command.type === "reset") {
      moveTo(presetRef.current.position, presetRef.current.target, duration === 0 ? 0 : 1.1);
      return;
    }
    if (!controls) return;

    const offset = new Vector3().copy(camera.position).sub(controls.target);
    const factor = command.type === "zoom-in" ? ZOOM_IN : ZOOM_OUT;
    const next = Math.min(
      controls.maxDistance,
      Math.max(controls.minDistance, offset.length() * factor),
    );
    offset.setLength(next).add(controls.target);
    moveTo([offset.x, offset.y, offset.z], null, secs);
  }, [command, camera, controlsRef, duration, moveTo]);

  return null;
}
