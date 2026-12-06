"use client";

import { MODEL_PATHS } from "@/lib/models";
import { HotelModel } from "./HotelModel";
import { PlaceholderFloor } from "./Placeholders";

interface Props {
  loadingLabel: string;
  placeholderBadge: string;
}

/** Floor plan view. Loads /models/floors/floor-01.glb when present. */
export function FloorPlanScene({ loadingLabel, placeholderBadge }: Props) {
  return (
    <HotelModel
      path={MODEL_PATHS.floor}
      loadingLabel={loadingLabel}
      placeholder={<PlaceholderFloor badge={placeholderBadge} />}
    />
  );
}
