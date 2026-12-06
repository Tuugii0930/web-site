"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { CAMERA_PRESETS, INTRO_CAMERA } from "@/lib/models";
import type { SceneView } from "@/types";
import { CameraController } from "./CameraController";
import { FloorPlanScene } from "./FloorPlanScene";
import { HotelExterior } from "./HotelExterior";
import { ModelLoader } from "./ModelLoader";
import { RoomPreview } from "./RoomPreview";

export interface HotelSceneProps {
  view: SceneView;
  /** When false the camera rests at the intro position (before scrolling into view). */
  active: boolean;
  loadingLabel: string;
  placeholderBadge: string;
  ariaLabel: string;
  onCanvasError?: () => void;
}

/**
 * The interactive Three.js scene. Loaded lazily (client only) by HotelExperience.
 * Text is passed as props because React context does not cross the R3F boundary.
 */
export default function HotelScene({
  view,
  active,
  loadingLabel,
  placeholderBadge,
  ariaLabel,
  onCanvasError,
}: HotelSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const preset = active ? CAMERA_PRESETS[view] : INTRO_CAMERA;
  const labels = { loadingLabel, placeholderBadge };

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: INTRO_CAMERA.position, fov: 42, near: 0.1, far: 200 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-label={ariaLabel}
      role="img"
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onCanvasError?.();
        });
      }}
    >
      <color attach="background" args={["#090B10"]} />
      <fog attach="fog" args={["#090B10", 22, 50]} />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.6}
        color="#fff1d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />

      {/* Local environment lighting: no external HDR download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2} position={[0, 6, -6]} scale={[14, 4, 1]} color="#ffe9c4" />
        <Lightformer form="rect" intensity={1} position={[-8, 3, 4]} scale={[6, 6, 1]} color="#9db4d6" />
      </Environment>

      <Suspense fallback={<ModelLoader label={loadingLabel} />}>
        {view === "exterior" && <HotelExterior {...labels} />}
        {view === "floor" && <FloorPlanScene {...labels} />}
        {view === "room" && <RoomPreview {...labels} />}
      </Suspense>

      <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={30} blur={2.4} far={12} />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={4}
        maxDistance={32}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={false}
      />
      <CameraController preset={preset} controlsRef={controlsRef} />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
