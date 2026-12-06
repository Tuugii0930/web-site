"use client";

import { EXTERIOR_MODEL } from "@/lib/models";
import type { HotspotId, SceneLabels } from "@/types";
import { HotelModel } from "./HotelModel";
import { ConceptualBuilding } from "./Placeholders";
import { SceneHotspot } from "./RoomHotspot";

interface Props {
  labels: SceneLabels;
  onHotspot: (id: HotspotId) => void;
}

/**
 * Exterior view. Loads /models/exterior/hotel.glb when present, otherwise a
 * labelled conceptual building with two hotspots. Hotspots belong to the
 * conceptual geometry, so they are not shown over an official model.
 */
export function HotelExterior({ labels, onHotspot }: Props) {
  return (
    <HotelModel
      path={EXTERIOR_MODEL}
      loadingLabel={labels.loading}
      placeholder={
        <>
          <ConceptualBuilding badge={labels.placeholderBadge} />
          <SceneHotspot
            position={[-0.8, 3.95, 1.75]}
            label={labels.tower}
            onSelect={() => onHotspot("tower")}
          />
          <SceneHotspot
            position={[3.4, 1.7, 2.95]}
            label={labels.podium}
            onSelect={() => onHotspot("podium")}
          />
        </>
      }
    />
  );
}
