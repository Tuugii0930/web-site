"use client";

import { Html, useProgress } from "@react-three/drei";

/**
 * Suspense fallback rendered inside the Canvas while a GLB downloads.
 * Text is passed in as a prop because React context does not cross the
 * R3F reconciler boundary.
 */
export function ModelLoader({ label }: { label: string }) {
  const { progress } = useProgress();
  const pct = Math.round(progress);

  return (
    <Html center>
      <div
        role="status"
        aria-live="polite"
        style={{
          minWidth: 180,
          textAlign: "center",
          fontFamily: "var(--font-sans), sans-serif",
          color: "#F5F3EF",
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#D6BD88",
          }}
        >
          {label}
        </div>
        <div
          style={{
            marginTop: 12,
            height: 2,
            background: "rgba(245,243,239,0.15)",
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              background: "#D6BD88",
              transition: "width 150ms linear",
            }}
          />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: "#A5A5A5" }}>{pct}%</div>
      </div>
    </Html>
  );
}
