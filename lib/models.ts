import type { CameraPreset, SceneView } from "@/types";

/**
 * Model locations (files in /public). Replace a file to replace the model;
 * no code changes are required. Missing files show a labelled placeholder.
 */
export const MODEL_PATHS: Record<SceneView, string> = {
  exterior: "/models/exterior/hotel.glb",
  floor: "/models/floors/floor-01.glb",
  room: "/models/interiors/room-standard.glb",
};

/**
 * Camera presets are placeholders sized for the abstract placeholder scenes.
 * Retune them when real models arrive.
 */
export const CAMERA_PRESETS: Record<SceneView, CameraPreset> = {
  exterior: { position: [9, 5, 11], target: [0, 2.2, 0] },
  floor: { position: [0, 9, 7], target: [0, 0, 0] },
  room: { position: [4.5, 2.6, 5.5], target: [0, 1, 0] },
};

/** Slow intro position used before the scene scrolls into view. */
export const INTRO_CAMERA: CameraPreset = {
  position: [16, 9, 18],
  target: [0, 2, 0],
};
