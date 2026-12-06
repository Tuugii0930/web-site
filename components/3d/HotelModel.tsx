"use client";

import { Suspense, useEffect, useMemo, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import { Mesh } from "three";
import { withBase } from "@/lib/assets";
import { useModelAvailable } from "@/hooks/useModelAvailable";
import { ModelErrorBoundary } from "./ModelErrorBoundary";
import { ModelLoader } from "./ModelLoader";

interface HotelModelProps {
  /** GLB/GLTF path inside /public. */
  path: string;
  /** Rendered when the file is missing or fails to load. */
  placeholder: ReactNode;
  loadingLabel: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

function GltfModel({
  path,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: Pick<HotelModelProps, "path" | "scale" | "position" | "rotation">) {
  const { scene: cachedScene } = useGLTF(path);
  // A GLTF loader caches its scene. Clone the Object3D tree before mounting so
  // separate viewers never try to re-parent the same scene instance. Geometry,
  // materials and textures remain shared and must not be disposed here.
  const scene = useMemo(() => cachedScene.clone(true), [cachedScene]);

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj instanceof Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [scene]);

  // useGLTF caches the parsed scene and its GPU resources. Do not dispose of
  // geometries, materials or textures here: another mounted view (or a later
  // visit to this view) may reuse the same cached assets. drei manages the
  // loader cache; shared resources remain valid across view transitions.

  return <primitive object={scene} scale={scale} position={position} rotation={rotation} />;
}

/**
 * Generic GLB loader with three states:
 *  - file missing  -> placeholder
 *  - loading       -> progress indicator
 *  - load error    -> placeholder
 * Swap the file in /public/models to replace the model; no code changes.
 */
export function HotelModel({ path: rawPath, placeholder, loadingLabel, ...transform }: HotelModelProps) {
  const path = withBase(rawPath);
  const status = useModelAvailable(path);

  if (status === "checking") return null;
  if (status === "missing") return <>{placeholder}</>;

  return (
    <ModelErrorBoundary fallback={placeholder}>
      <Suspense fallback={<ModelLoader label={loadingLabel} />}>
        <GltfModel path={path} {...transform} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
