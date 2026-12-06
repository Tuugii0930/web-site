"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import type { Group } from "three";
import { demoRoomsForFloor } from "@/lib/virtual-tour-data";
import type { SceneLabels } from "@/types";
import { FloorPlanScene } from "./FloorPlanScene";
import { RoomHotspot } from "./RoomHotspot";

interface Props {
  floorIndex: number;
  /** True only while the conceptual slab is shown (no official model). */
  showDemoRooms: boolean;
  selectedRoomId: string | null;
  onSelectRoom: (id: string | null) => void;
  labels: SceneLabels;
  reducedMotion: boolean;
}

/**
 * Floor exploration scene: floor geometry, clickable demo room markers and a
 * slide-in transition whenever the selected floor changes.
 */
export function InteractiveFloorScene({
  floorIndex,
  showDemoRooms,
  selectedRoomId,
  onSelectRoom,
  labels,
  reducedMotion,
}: Props) {
  const groupRef = useRef<Group>(null);
  const rooms = useMemo(() => demoRoomsForFloor(floorIndex), [floorIndex]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || reducedMotion) return;
    const move = gsap.fromTo(group.position, { y: -1.2 }, { y: 0, duration: 0.9, ease: "power3.out" });
    const grow = gsap.fromTo(
      group.scale,
      { x: 0.94, y: 0.94, z: 0.94 },
      { x: 1, y: 1, z: 1, duration: 0.9, ease: "power3.out" },
    );
    return () => {
      move.kill();
      grow.kill();
      group.position.y = 0;
      group.scale.set(1, 1, 1);
    };
  }, [floorIndex, reducedMotion]);

  return (
    <group ref={groupRef}>
      <FloorPlanScene floorIndex={floorIndex} labels={labels} />
      {showDemoRooms &&
        rooms.map((room) => (
          <RoomHotspot
            key={room.id}
            room={room}
            selected={room.id === selectedRoomId}
            label={labels.roomMarker(room.number)}
            onSelect={onSelectRoom}
          />
        ))}
    </group>
  );
}
