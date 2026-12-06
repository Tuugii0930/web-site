"use client";

import { Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut, type LucideIcon } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { VIEW_PRESETS } from "@/lib/models";
import { cn } from "@/lib/utils";
import type { PresetId, SceneView } from "@/types";

interface ControlsProps {
  onReset: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFullscreen?: () => void;
  isFullscreen: boolean;
}

function IconButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center text-ivory/85 transition-colors hover:text-gold"
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}

/** Reset, zoom and fullscreen buttons (44px touch targets). */
export function VirtualTourControls({
  onReset,
  onZoomIn,
  onZoomOut,
  onFullscreen,
  isFullscreen,
}: ControlsProps) {
  const { t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.tour.controls.label}
      className="flex flex-col border border-gold/25 bg-ink/55 backdrop-blur-md"
    >
      <IconButton icon={ZoomIn} label={t.tour.controls.zoomIn} onClick={onZoomIn} />
      <IconButton icon={ZoomOut} label={t.tour.controls.zoomOut} onClick={onZoomOut} />
      <IconButton icon={RotateCcw} label={t.tour.controls.reset} onClick={onReset} />
      {onFullscreen && (
        <IconButton
          icon={isFullscreen ? Minimize2 : Maximize2}
          label={isFullscreen ? t.tour.controls.exitFullscreen : t.tour.controls.fullscreen}
          onClick={onFullscreen}
        />
      )}
    </div>
  );
}

interface PresetProps {
  view: SceneView;
  selected: PresetId;
  onSelect: (id: PresetId) => void;
}

/** Camera preset chips for the current view. */
export function CameraPresetSelector({ view, selected, onSelect }: PresetProps) {
  const { t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.tour.controls.presetsLabel}
      className="flex max-w-full overflow-x-auto border border-gold/25 bg-ink/55 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {VIEW_PRESETS[view].map(({ id }) => (
        <button
          key={id}
          type="button"
          aria-pressed={selected === id}
          onClick={() => onSelect(id)}
          className={cn(
            "h-11 shrink-0 px-4 text-[0.66rem] uppercase tracking-[0.18em] transition-colors",
            selected === id ? "bg-gold/15 text-gold" : "text-ivory/75 hover:text-gold",
          )}
        >
          {t.tour.presets[id]}
        </button>
      ))}
    </div>
  );
}
