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
