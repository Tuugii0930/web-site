import type { mn } from "@/locales/mn";

export type Locale = "mn" | "en";

type DeepString<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends readonly (infer U)[]
      ? DeepString<U>[]
      : DeepString<T[K]>;
};

/** Shape shared by every locale file. Mongolian is the source of truth. */
export type Dictionary = DeepString<typeof mn>;

export type SceneView = "exterior" | "floor" | "room";

export type ModelStatus = "checking" | "ready" | "missing";

export type RenderMode = "checking" | "webgl" | "static";

export type StaticReason = "low-power" | "no-webgl" | "error";

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export type RoomCategory = "standard" | "deluxe" | "suite";

export type PresetId =
  | "overview"
  | "front"
  | "aerial"
  | "side"
  | "angled"
  | "top"
  | "corner";

export type HotspotId = "tower" | "podium";

export interface CameraCommand {
  type: "zoom-in" | "zoom-out" | "reset";
  /** Increment to re-fire the same command type. */
  id: number;
}

/**
 * Text used inside the R3F Canvas. React context does not cross the Canvas
 * boundary, so the UI layer resolves translations and passes them down.
 */
export interface SceneLabels {
  loading: string;
  placeholderBadge: string;
  ariaLabel: string;
  tower: string;
  podium: string;
  roomMarker: (n: number) => string;
}
