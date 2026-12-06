"use client";

import { floorModelPath } from "@/lib/models";
import type { SceneLabels } from "@/types";
import { HotelModel } from "./HotelModel";
import { ConceptualFloorPlate } from "./Placeholders";

interface Props {
  floorIndex: number;
  labels: SceneLabels;
}

/** Floor geometry only. Loads /models/floors/floor-NN.glb or a conceptual slab. */
export function FloorPlanScene({ floorIndex, labels }: Props) {
  return (
    <HotelModel
      path={floorModelPath(floorIndex)}
      loadingLabel={labels.loading}
      placeholder={<ConceptualFloorPlate badge={labels.placeholderBadge} />}
    />
  );
}
