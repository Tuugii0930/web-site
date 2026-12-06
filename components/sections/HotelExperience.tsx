"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ModelErrorBoundary } from "@/components/3d/ModelErrorBoundary";
import { useLocale } from "@/components/LocaleProvider";
import { Button } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FloorSelector } from "@/components/virtual-tour/FloorSelector";
import { RoomCategorySelector } from "@/components/virtual-tour/RoomCategorySelector";
import { RoomInformationPanel } from "@/components/virtual-tour/RoomInformationPanel";
import {
  CameraPresetSelector,
  VirtualTourControls,
} from "@/components/virtual-tour/VirtualTourControls";
import { VirtualTourNavigation } from "@/components/virtual-tour/VirtualTourNavigation";
import { useGsap } from "@/hooks/useGsap";
import { useInView, useInViewOnce } from "@/hooks/useInView";
import { useModelAvailable } from "@/hooks/useModelAvailable";
import { useRenderMode } from "@/hooks/useRenderMode";
import { withBase } from "@/lib/assets";
import { ScrollTrigger } from "@/lib/gsap";
import { IMAGES } from "@/lib/hotel-data";
import { DEFAULT_PRESET, modelPathFor } from "@/lib/models";
import { format } from "@/lib/utils";
import {
  DEMO_FLOOR_COUNT,
  ROOM_CATEGORIES,
  findDemoRoom,
} from "@/lib/virtual-tour-data";
import type {
  CameraCommand,
  HotspotId,
  PresetId,
  RoomCategory,
  SceneLabels,
  SceneView,
} from "@/types";

function SceneLoading() {
  const { t } = useLocale();
  return (
    <div
      role="status"
      className="flex h-full w-full items-center justify-center text-[0.7rem] uppercase tracking-luxe text-gold"
    >
      {t.tour.loadingScene}
    </div>
  );
}

// Lazy-loaded, client-only: three.js is not in the initial bundle.
const HotelScene = dynamic(() => import("@/components/3d/HotelScene"), {
  ssr: false,
  loading: () => <SceneLoading />,
});

export function HotelExperience() {
  const { t } = useLocale();
  const reducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const near = useInViewOnce(stageRef, "300px");
  const visible = useInView(stageRef);
  const { mode, reason, forceWebGL, reportError } = useRenderMode();

  const [view, setView] = useState<SceneView>("exterior");
  const [presetId, setPresetId] = useState<PresetId>(DEFAULT_PRESET.exterior);
  const [floorIndex, setFloorIndex] = useState(Math.floor(DEMO_FLOOR_COUNT / 2));
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [roomCategory, setRoomCategory] = useState<RoomCategory>("standard");
  const [command, setCommand] = useState<CameraCommand | null>(null);
  const [active, setActive] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  // Only the model of the current view is checked and loaded.
  const modelPath = modelPathFor(view, floorIndex, roomCategory);
  const modelStatus = useModelAvailable(withBase(modelPath));
  const conceptual = modelStatus === "missing";
  const officialModel = modelStatus === "ready";

  // GSAP ScrollTrigger decides when the camera dollies in from the intro position.
  useGsap(sectionRef, () => {
    if (!stageRef.current) return;
    ScrollTrigger.create({
      trigger: stageRef.current,
      start: "top 70%",
      once: true,
      onEnter: () => setActive(true),
    });
  });
  // With reduced motion GSAP is skipped, so activate once the stage is near.
  useEffect(() => {
    if (reducedMotion && near) setActive(true);
  }, [reducedMotion, near]);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const onChange = () => setIsFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const changeView = useCallback((next: SceneView) => {
    setView(next);
    setPresetId(DEFAULT_PRESET[next]);
    setSelectedRoomId(null);
  }, []);

  const back = useCallback(
    () => changeView(view === "room" ? "floor" : "exterior"),
    [changeView, view],
  );

  const selectFloor = useCallback((index: number) => {
    setFloorIndex(index);
    setSelectedRoomId(null);
  }, []);

  const selectCategory = useCallback((category: RoomCategory) => setRoomCategory(category), []);

  const sendCommand = useCallback(
    (type: CameraCommand["type"]) => setCommand((c) => ({ type, id: (c?.id ?? 0) + 1 })),
    [],
  );

  const onHotspot = useCallback(
    (id: HotspotId) => {
      if (id === "tower") changeView("floor");
      else setPresetId("front");
    },
    [changeView],
  );

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  }, []);

  const labels = useMemo<SceneLabels>(
    () => ({
      loading: t.experience.loading,
      placeholderBadge: t.experience.placeholderBadge,
      ariaLabel: t.experience.sceneLabel,
      tower: t.tour.exterior.towerHotspot,
      podium: t.tour.exterior.podiumHotspot,
      roomMarker: (n: number) => format(t.tour.floors.roomMarker, { n }),
    }),
    [t],
  );

  const categoryName = (c: RoomCategory) => t.rooms.items[ROOM_CATEGORIES.indexOf(c)].name;
  const selectedRoom = view === "floor" && conceptual ? findDemoRoom(floorIndex, selectedRoomId) : null;

  const reasonText =
    reason === "no-webgl"
      ? t.experience.fallbackNoWebgl
      : reason === "error"
        ? t.experience.fallbackError
        : t.experience.fallbackLowPower;

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="section-pad bg-surface"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading
          id="experience-title"
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          lead={t.experience.body}
        />

        <div
          ref={stageRef}
          className="tour-stage relative mt-12 aspect-[3/4] w-full overflow-hidden border border-gold/15 bg-ink sm:aspect-[16/10]"
        >
          {mode === "webgl" && near && (
            <>
              <ModelErrorBoundary fallback={null} onError={reportError}>
                <HotelScene
                  view={view}
                  presetId={presetId}
                  active={active}
                  visible={visible}
                  reducedMotion={reducedMotion}
                  floorIndex={floorIndex}
                  showDemoRooms={conceptual}
                  selectedRoomId={selectedRoomId}
                  roomCategory={roomCategory}
                  command={command}
                  labels={labels}
                  onHotspot={onHotspot}
                  onSelectRoom={setSelectedRoomId}
                  onCanvasError={reportError}
                />
              </ModelErrorBoundary>

              {/* View-change veil: a short fade between scenes. */}
              <motion.div
                key={`${view}-${view === "floor" ? floorIndex : roomCategory}`}
                aria-hidden
                initial={{ opacity: reducedMotion ? 0 : 0.8 }}
                animate={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 z-10 bg-ink"
              />

              <div className="absolute left-3 right-16 top-3 z-20 flex flex-col items-start gap-2">
                <VirtualTourNavigation view={view} onChange={changeView} onBack={back} />
                <CameraPresetSelector view={view} selected={presetId} onSelect={setPresetId} />
              </div>

              <div className="absolute right-3 top-3 z-20">
                <VirtualTourControls
                  onReset={() => sendCommand("reset")}
                  onZoomIn={() => sendCommand("zoom-in")}
                  onZoomOut={() => sendCommand("zoom-out")}
                  onFullscreen={canFullscreen ? toggleFullscreen : undefined}
                  isFullscreen={isFullscreen}
                />
              </div>

              {view === "floor" && (
                <div className="absolute left-3 top-[8.5rem] z-20">
                  <FloorSelector
                    count={DEMO_FLOOR_COUNT}
                    selected={floorIndex}
                    onSelect={selectFloor}
                  />
                </div>
              )}

              {view === "room" && (
                <div className="absolute left-3 top-[8.5rem] z-20 max-w-[calc(100%-5rem)] overflow-x-auto">
                  <RoomCategorySelector selected={roomCategory} onSelect={selectCategory} />
                </div>
              )}

              <div className="absolute inset-x-3 bottom-3 z-20 md:inset-x-auto md:right-4 md:w-80">
                <AnimatePresence mode="wait">
                  {selectedRoom ? (
                    <RoomInformationPanel
                      key={selectedRoom.id}
                      eyebrow={t.tour.room.demoRoomEyebrow}
                      title={format(t.tour.floors.roomMarker, { n: selectedRoom.number })}
                      tag={t.tour.conceptTag}
                      body={format(t.tour.room.demoRoomBody, {
                        category: categoryName(selectedRoom.category),
                      })}
                      note={format(t.tour.floors.floorLabel, { n: floorIndex + 1 })}
                      onClose={() => setSelectedRoomId(null)}
                      actions={[
                        {
                          label: t.tour.room.viewInterior,
                          onClick: () => {
                            setRoomCategory(selectedRoom.category);
                            changeView("room");
                          },
                        },
                      ]}
                    />
                  ) : view === "room" ? (
                    <RoomInformationPanel
                      key={`room-${roomCategory}`}
                      eyebrow={t.tour.room.categoryLabel}
                      title={categoryName(roomCategory)}
                      tag={conceptual ? t.tour.conceptTag : undefined}
                      body={
                        t.rooms.items[ROOM_CATEGORIES.indexOf(roomCategory)].desc
                      }
                      note={officialModel ? t.tour.officialModelNote : t.tour.room.conceptBody}
                    />
                  ) : view === "floor" && officialModel ? (
                    <RoomInformationPanel
                      key="floor-official"
                      eyebrow={t.experience.views.floor}
                      title={format(t.tour.floors.floorLabel, { n: floorIndex + 1 })}
                      body={t.tour.officialModelNote}
                    />
                  ) : null}
                </AnimatePresence>
              </div>
            </>
          )}

          {mode === "static" && (
            <>
              <ImageSlot
                src={IMAGES.experience}
                alt={t.experience.sceneLabel}
                slotLabel="exterior-static.jpg"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-ink via-ink/85 to-transparent p-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">{t.experience.fallbackTitle}</p>
                  <p className="mt-2 max-w-md text-sm text-muted">{reasonText}</p>
                </div>
                {reason !== "no-webgl" && (
                  <Button variant="ghost" onClick={forceWebGL}>
                    {t.experience.loadAnyway}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        {mode === "webgl" && (
          <div className="mt-4 space-y-1 text-xs text-muted">
            <p className="uppercase tracking-luxe">{t.experience.hint}</p>
            {conceptual && <p>{t.tour.conceptBanner}</p>}
            {view === "floor" && conceptual && <p>{t.tour.floors.demoNote}</p>}
            {view === "floor" && conceptual && !selectedRoom && <p>{t.tour.floors.hint}</p>}
          </div>
        )}

        <p className="sr-only" role="status" aria-live="polite">
          {format(t.tour.announceView, { view: t.experience.views[view] })}
        </p>
      </div>
    </section>
  );
}
