"use client";

import { Edges, Html } from "@react-three/drei";

/**
 * TEMPORARY, ABSTRACT placeholders. They are deliberately plain wireframe
 * volumes: they do NOT represent the real hotel's size, floor count,
 * windows or room layout. Each carries a visible label.
 */

function PlaceholderBadge({ text, y }: { text: string; y: number }) {
  return (
    <Html center position={[0, y, 0]} zIndexRange={[10, 0]}>
      <div
        style={{
          whiteSpace: "nowrap",
          padding: "6px 12px",
          border: "1px solid rgba(214,189,136,0.6)",
          background: "rgba(9,11,16,0.8)",
          color: "#D6BD88",
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          fontFamily: "var(--font-sans), sans-serif",
          pointerEvents: "none",
        }}
      >
        {text}
      </div>
    </Html>
  );
}

function Block({
  size,
  position,
  opacity = 0.9,
}: {
  size: [number, number, number];
  position: [number, number, number];
  opacity?: number;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color="#1a1f27"
        roughness={0.6}
        metalness={0.2}
        transparent
        opacity={opacity}
      />
      <Edges color="#D6BD88" threshold={15} />
    </mesh>
  );
}

export function PlaceholderBuilding({ badge }: { badge: string }) {
  return (
    <group>
      <Block size={[7, 1.2, 4.5]} position={[0, 0.6, 0]} />
      <Block size={[3.4, 5, 3]} position={[-0.8, 3.7, 0]} />
      <PlaceholderBadge text={badge} y={7} />
    </group>
  );
}

export function PlaceholderFloor({ badge }: { badge: string }) {
  return (
    <group>
      <Block size={[9, 0.2, 4.6]} position={[0, 0.1, 0]} />
      <Block size={[2.2, 0.9, 1.6]} position={[-3, 0.65, -1.2]} opacity={0.6} />
      <Block size={[2.2, 0.9, 1.6]} position={[0, 0.65, -1.2]} opacity={0.6} />
      <Block size={[2.2, 0.9, 1.6]} position={[3, 0.65, -1.2]} opacity={0.6} />
      <Block size={[2.2, 0.9, 1.6]} position={[-3, 0.65, 1.2]} opacity={0.6} />
      <Block size={[2.2, 0.9, 1.6]} position={[3, 0.65, 1.2]} opacity={0.6} />
      <PlaceholderBadge text={badge} y={2.2} />
    </group>
  );
}

export function PlaceholderRoom({ badge }: { badge: string }) {
  return (
    <group>
      <Block size={[6, 0.15, 5]} position={[0, 0.07, 0]} />
      <Block size={[6, 2.6, 0.12]} position={[0, 1.4, -2.5]} opacity={0.35} />
      <Block size={[0.12, 2.6, 5]} position={[-3, 1.4, 0]} opacity={0.35} />
      <Block size={[2, 0.5, 2.4]} position={[-1.4, 0.4, -1]} opacity={0.7} />
      <PlaceholderBadge text={badge} y={3.4} />
    </group>
  );
}
