"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { withBase } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface ImageSlotProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Short caption shown on the placeholder, e.g. "Hero image". */
  slotLabel?: string;
}

/**
 * Shows a real photo when the file exists in /public, otherwise a clearly
 * labelled placeholder. No stock or invented imagery is used.
 */
export function ImageSlot({ src, alt, className, priority, slotLabel }: ImageSlotProps) {
  const { t } = useLocale();
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  // The error event can fire before hydration; re-check once mounted.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-surface", className)}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={withBase(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {failed && (
        <div
          role="img"
          aria-label={`${alt} (${t.common.imagePending})`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_30%_20%,rgba(214,189,136,0.14),transparent_55%),linear-gradient(135deg,#11151b,#0b0e13)] p-4 text-center"
        >
          <span className="h-px w-10 bg-gold/50" aria-hidden />
          <span className="text-[0.65rem] uppercase tracking-luxe text-gold/80">
            {t.common.imagePending}
          </span>
          {slotLabel && <span className="text-xs text-muted">{slotLabel}</span>}
        </div>
      )}
    </div>
  );
}
