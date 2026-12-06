import type { CameraPreset, PresetId, RoomCategory, SceneView } from "@/types";

/**
 * Model locations (files in /public). Replace a file to replace the model;
 * no code changes are required. Missing files show a labelled conceptual
 * placeholder. Only the model for the CURRENT view is ever loaded.
 */
export const EXTERIOR_MODEL = "/models/exterior/hotel.glb";

/** floor-01.glb, floor-02.glb, ... (index is zero-based). */
export function floorModelPath(floorIndex: number): string {
  return `/models/floors/floor-${String(floorIndex + 1).padStart(2, "0")}.glb`;
}

export const ROOM_MODEL_PATHS: Record<RoomCategory, string> = {
  standard: "/models/interiors/room-standard.glb",
  deluxe: "/models/interiors/room-deluxe.glb",
  suite: "/models/interiors/room-suite.glb",
};

export function modelPathFor(
  view: SceneView,
  floorIndex: number,
  category: RoomCategory,
): string {
  if (view === "exterior") return EXTERIOR_MODEL;
  if (view === "floor") return floorModelPath(floorIndex);
  return ROOM_MODEL_PATHS[category];
}

export interface PresetDef {
  id: PresetId;
  camera: CameraPreset;
}

/**
 * Camera presets are tuned for the abstract conceptual scenes.
 * Retune them when official models arrive.
 */
export const VIEW_PRESETS: Record<SceneView, PresetDef[]> = {
  exterior: [
    { id: "overview", camera: { position: [10, 6, 12], target: [0, 3, 0] } },
    { id: "front", camera: { position: [0.5, 3.2, 15], target: [0, 3, 0] } },
    { id: "aerial", camera: { position: [8, 16, 9], target: [0, 2.5, 0] } },
    { id: "side", camera: { position: [15, 4, 0.5], target: [0, 3, 0] } },
  ],
  floor: [
    { id: "angled", camera: { position: [0, 8, 8.5], target: [0, 0, 0] } },
    { id: "top", camera: { position: [0, 13, 0.01], target: [0, 0, 0] } },
  ],
  room: [
    { id: "corner", camera: { position: [4.5, 2.8, 5.5], target: [0, 1, 0] } },
    { id: "top", camera: { position: [0, 8, 0.01], target: [0, 0, 0] } },
  ],
};

export const DEFAULT_PRESET: Record<SceneView, PresetId> = {
  exterior: "overview",
  floor: "angled",
  room: "corner",
};

export function getPreset(view: SceneView, id: PresetId): CameraPreset {
  const list = VIEW_PRESETS[view];
  return (list.find((p) => p.id === id) ?? list[0]).camera;
}

export const ORBIT_LIMITS: Record<SceneView, { min: number; max: number }> = {
  exterior: { min: 5, max: 34 },
  floor: { min: 4, max: 26 },
  room: { min: 2.5, max: 14 },
};

/** Slow intro position used before the scene scrolls into view. */
export const INTRO_CAMERA: CameraPreset = {
  position: [16, 9, 18],
  target: [0, 2, 0],
};
