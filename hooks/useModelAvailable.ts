"use client";

import { useEffect, useState } from "react";
import type { ModelStatus } from "@/types";

/**
 * Checks whether a model file exists before handing it to the GLTF loader,
 * so a missing file shows the placeholder instead of an error.
 */
export function useModelAvailable(path: string): ModelStatus {
  const [status, setStatus] = useState<ModelStatus>("checking");

  useEffect(() => {
    let cancelled = false;
    setStatus("checking");
    fetch(path, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") ?? "";
        const looksLikeHtml = type.includes("text/html");
        if (!cancelled) setStatus(res.ok && !looksLikeHtml ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return status;
}
