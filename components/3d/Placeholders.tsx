"use client";

import { Edges, Html } from "@react-three/drei";
import { DEMO_FLOOR_COUNT } from "@/lib/virtual-tour-data";

/**
 * CONCEPTUAL visualisations. They are abstract architectural massing studies
 * built to make the interface feel complete. They are NOT the real hotel:
 * proportions, floor count, windows and room layout are all invented, and
 * every scene carries a visible label saying so.
 */

const GOLD = "#D6BD88";
const FLOOR_HEIGHT = 0.85;
const PODIUM_HEIGHT = 1.4;

export function PlaceholderBadge({ text, y }: { text: string; y: number }) {
  return (
    <Html center position={[0, y, 0]} zIndexRange={[10, 0]}>
      <div className="pointer-events-none whitespace-nowrap border border-gold/60 bg-ink/80 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.2em] text-gold backdrop-blur">
        {text}
      </div>
    </Html>
  );
}

function GoldLine({
  size,
  position,
}: {
  size: [number, number, number];
  position: [number, number, number];
}) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.55} roughness={0.35} metalness={0.8} />
    </mesh>
  );
}

/** Stacked glass tower on a podium. Height of the stack follows the demo floor count. */
export function ConceptualBuilding({ badge }: { badge: string }) {
  const top = PODIUM_HEIGHT + DEMO_FLOOR_COUNT * FLOOR_HEIGHT;

  return (
    <group>
      {/* Podium */}
      <mesh position={[1.2, PODIUM_HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, PODIUM_HEIGHT, 5.5]} />
        <meshPhysicalMaterial color="#161b23" roughness={0.3} metalness={0.55} clearcoat={0.4} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <GoldLine size={[8.3, 0.08, 5.8]} position={[1.2, PODIUM_HEIGHT + 0.04, 0]} />

      {/* Tower glass bands and gold floor slabs */}
      {Array.from({ length: DEMO_FLOOR_COUNT }, (_, i) => {
        const y = PODIUM_HEIGHT + i * FLOOR_HEIGHT;
        return (
          <group key={i}>
            <mesh position={[-0.8, y + FLOOR_HEIGHT / 2, 0]} castShadow>
              <boxGeometry args={[3.4, FLOOR_HEIGHT - 0.08, 3]} />
              <meshPhysicalMaterial
                color="#7f98b8"
                transparent
                opacity={0.5}
                roughness={0.08}
                metalness={0.2}
                emissive="#ffcf8a"
                emissiveIntensity={0.14}
              />
            </mesh>
            <GoldLine size={[3.6, 0.07, 3.2]} position={[-0.8, y, 0]} />
          </group>
        );
      })}
      <GoldLine size={[3.6, 0.07, 3.2]} position={[-0.8, top, 0]} />

      {/* Crown */}
      <mesh position={[-0.8, top + 0.32, 0]} castShadow>
        <boxGeometry args={[2.4, 0.5, 2.2]} />
        <meshStandardMaterial color="#10141b" roughness={0.4} metalness={0.5} />
        <Edges color={GOLD} threshold={15} />
      </mesh>

      <PlaceholderBadge text={badge} y={top + 2} />
    </group>
  );
}

/** Slab and corridor that room markers sit on. */
export function ConceptualFloorPlate({ badge }: { badge: string }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 0.2, 6.2]} />
        <meshStandardMaterial color="#141922" roughness={0.5} metalness={0.3} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <mesh position={[0, 0.215, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.02, 1.4]} />
        <meshStandardMaterial color="#1f2632" roughness={0.6} />
      </mesh>
      <PlaceholderBadge text={badge} y={2.3} />
    </group>
  );
}

/** Abstract open room volume with warm interior light. */
export function ConceptualRoom({ badge }: { badge: string }) {
  return (
    <group>
      <mesh position={[0, 0.07, 0]} receiveShadow castShadow>
        <boxGeometry args={[6, 0.15, 5]} />
        <meshStandardMaterial color="#1a1f27" roughness={0.45} metalness={0.3} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <mesh position={[0, 1.4, -2.5]} receiveShadow>
        <boxGeometry args={[6, 2.6, 0.12]} />
        <meshStandardMaterial color="#1a1f27" transparent opacity={0.4} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <mesh position={[-3, 1.4, 0]} receiveShadow>
        <boxGeometry args={[0.12, 2.6, 5]} />
        <meshStandardMaterial color="#1a1f27" transparent opacity={0.4} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <mesh position={[-1.3, 0.4, -1]} castShadow>
        <boxGeometry args={[2, 0.5, 2.4]} />
        <meshStandardMaterial color="#232a35" roughness={0.6} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <mesh position={[1.6, 0.3, 1.2]} castShadow>
        <boxGeometry args={[1.2, 0.3, 1.2]} />
        <meshStandardMaterial color="#232a35" roughness={0.6} />
        <Edges color={GOLD} threshold={15} />
      </mesh>
      <pointLight position={[0, 2.3, 0]} intensity={14} distance={9} color="#ffd9a0" castShadow />
      <PlaceholderBadge text={badge} y={3.4} />
    </group>
  );
}
