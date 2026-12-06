"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Grid,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { INTRO_CAMERA, ORBIT_LIMITS, getPreset } from "@/lib/models";
import type {
  CameraCommand,
  HotspotId,
  PresetId,
  RoomCategory,
  SceneLabels,
  SceneView,
} from "@/types";
import { CameraController } from "./CameraController";
import { HotelExterior } from "./HotelExterior";
import { InteractiveFloorScene } from "./InteractiveFloorScene";
import { ModelLoader } from "./ModelLoader";
import { RoomPreview } from "./RoomPreview";

export interface HotelSceneProps {
  view: SceneView;
  presetId: PresetId;
  /** False until the section scrolls into view: camera rests at the intro position. */
  active: boolean;
  /** False when off-screen: rendering is paused to save battery. */
  visible: boolean;
  reducedMotion: boolean;
  floorIndex: number;
  /** True while the conceptual floor is shown (no official floor model). */
  showDemoRooms: boolean;
  selectedRoomId: string | null;
  roomCategory: RoomCategory;
  command: CameraCommand | null;
  labels: SceneLabels;
  onHotspot: (id: HotspotId) => void;
  onSelectRoom: (id: string | null) => void;
  onCanvasError: () => void;
}

/**
 * The interactive Three.js scene, loaded lazily (client only) by
 * HotelExperience. Only the model of the current view is mounted.
 */
export default function HotelScene({
  view,
  presetId,
  active,
  visible,
  reducedMotion,
  floorIndex,
  showDemoRooms,
  selectedRoomId,
  roomCategory,
  command,
  labels,
  onHotspot,
  onSelectRoom,
  onCanvasError,
}: HotelSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const preset = active ? getPreset(view, presetId) : INTRO_CAMERA;
  const limits = ORBIT_LIMITS[view];
  const isRoom = view === "room";

  return (
    <Canvas
      shadows
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: INTRO_CAMERA.position, fov: 42, near: 0.1, far: 200 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-label={labels.ariaLabel}
      role="img"
      onPointerMissed={() => onSelectRoom(null)}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onCanvasError();
        });
      }}
    >
      <color attach="background" args={["#090B10"]} />
      <fog attach="fog" args={["#090B10", 24, 55]} />

      <ambientLight intensity={isRoom ? 0.18 : 0.32} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={isRoom ? 0.5 : 1.7}
        color="#fff1d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-9, 5, -8]} intensity={0.55} color="#8fa8d6" />

      {/* Local environment lighting: no external HDR download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2} position={[0, 6, -6]} scale={[14, 4, 1]} color="#ffe9c4" />
        <Lightformer form="rect" intensity={1} position={[-8, 3, 4]} scale={[6, 6, 1]} color="#9db4d6" />
      </Environment>

      {!isRoom && (
        <>
          <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, 0]} receiveShadow>
            <circleGeometry args={[16, 64]} />
            <meshStandardMaterial color="#0d1118" roughness={0.92} />
          </mesh>
          <Grid
            position={[0, 0.005, 0]}
            args={[40, 40]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#262d3a"
            sectionSize={5}
            sectionThickness={0.9}
            sectionColor="#D6BD88"
            fadeDistance={26}
            fadeStrength={1.4}
            infiniteGrid
          />
        </>
      )}

      <Suspense fallback={<ModelLoader label={labels.loading} />}>
        {view === "exterior" && <HotelExterior labels={labels} onHotspot={onHotspot} />}
        {view === "floor" && (
          <InteractiveFloorScene
            floorIndex={floorIndex}
            showDemoRooms={showDemoRooms}
            selectedRoomId={selectedRoomId}
            onSelectRoom={onSelectRoom}
            labels={labels}
            reducedMotion={reducedMotion}
          />
        )}
        {view === "room" && (
          <RoomPreview category={roomCategory} labels={labels} reducedMotion={reducedMotion} />
        )}
      </Suspense>

      <ContactShadows position={[0, 0.01, 0]} opacity={isRoom ? 0.3 : 0.5} scale={30} blur={2.4} far={12} />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        regress
        enableDamping
        dampingFactor={0.07}
        minDistance={limits.min}
        maxDistance={limits.max}
        maxPolarAngle={Math.PI / 2.02}
        enablePan={false}
        rotateSpeed={0.7}
        zoomSpeed={0.8}
      />
      <CameraController
        preset={preset}
        controlsRef={controlsRef}
        command={command}
        duration={reducedMotion ? 0 : 1.8}
      />
      <AdaptiveDpr pixelated />
    </Canvas>
  );
}
