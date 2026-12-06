"use client";

import { memo, type ReactNode } from "react";
import { Edges, Html } from "@react-three/drei";
import { cn } from "@/lib/utils";
import type { DemoRoom } from "@/lib/virtual-tour-data";

interface SceneHotspotProps {
  position: [number, number, number];
  label: string;
  onSelect: () => void;
  selected?: boolean;
  content?: ReactNode;
}

/**
 * Accessible hotspot rendered as a real <button> over the canvas, so it is
 * keyboard focusable and works with touch (44px target).
 */
export function SceneHotspot({ position, label, onSelect, selected, content }: SceneHotspotProps) {
  return (
    <Html position={position} center zIndexRange={[20, 0]}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={selected}
        onClick={onSelect}
        className={cn(
          "group relative flex h-11 w-11 items-center justify-center rounded-full border text-xs font-medium backdrop-blur transition-all",
          selected
            ? "scale-110 border-gold bg-gold text-ink"
            : "border-gold/60 bg-ink/60 text-gold hover:bg-gold hover:text-ink",
        )}
      >
        {content ?? <span className="h-2 w-2 rounded-full bg-current" />}
        <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap border border-gold/30 bg-ink/90 px-2 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-ivory opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {label}
        </span>
      </button>
    </Html>
  );
}

interface RoomHotspotProps {
  room: DemoRoom;
  selected: boolean;
  label: string;
  onSelect: (id: string) => void;
}

/** Demo room block plus its marker. Clicking the block or the marker selects it. */
export const RoomHotspot = memo(function RoomHotspot({
  room,
  selected,
  label,
  onSelect,
}: RoomHotspotProps) {
  return (
    <group position={room.position}>
      <mesh
        castShadow
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelect(room.id);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <boxGeometry args={[2.2, 0.9, 1.8]} />
        <meshStandardMaterial
          color={selected ? "#D6BD88" : "#1d232d"}
          emissive={selected ? "#D6BD88" : "#000000"}
          emissiveIntensity={selected ? 0.55 : 0}
          roughness={0.5}
          metalness={0.3}
          transparent
          opacity={selected ? 0.95 : 0.78}
        />
        <Edges color={selected ? "#F5F3EF" : "#D6BD88"} threshold={15} />
      </mesh>
      <SceneHotspot
        position={[0, 0.85, 0]}
        label={label}
        selected={selected}
        onSelect={() => onSelect(room.id)}
        content={<span>{room.number}</span>}
      />
    </group>
  );
});
