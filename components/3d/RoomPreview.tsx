"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Group } from "three";
import { ROOM_MODEL_PATHS } from "@/lib/models";
import type { RoomCategory, SceneLabels } from "@/types";
import { HotelModel } from "./HotelModel";
import { ConceptualRoom } from "./Placeholders";

interface Props {
  category: RoomCategory;
  labels: SceneLabels;
  reducedMotion: boolean;
}

/**
 * Room interior viewer. One model per category, loaded only when that
 * category is selected. Falls back to a labelled conceptual room.
 */
export function RoomPreview({ category, labels, reducedMotion }: Props) {
  const groupRef = useRef<Group>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    const move = gsap.fromTo(group.position, { y: -0.4 }, { y: 0, duration: 0.8, ease: "power3.out" });
    const grow = gsap.fromTo(
      group.scale,
      { x: 0.92, y: 0.92, z: 0.92 },
      { x: 1, y: 1, z: 1, duration: 0.8, ease: "power3.out" },
    );
    return () => {
      move.kill();
      grow.kill();
      group.position.y = 0;
      group.scale.set(1, 1, 1);
    };
  }, [category, reducedMotion]);

  return (
    <group ref={groupRef}>
      <HotelModel
        path={ROOM_MODEL_PATHS[category]}
        loadingLabel={labels.loading}
        placeholder={<ConceptualRoom badge={labels.placeholderBadge} />}
      />
    </group>
  );
}
