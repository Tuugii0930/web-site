"use client";

import { MODEL_PATHS } from "@/lib/models";
import { HotelModel } from "./HotelModel";
import { PlaceholderBuilding } from "./Placeholders";

interface Props {
  loadingLabel: string;
  placeholderBadge: string;
}

/** Exterior of the hotel. Loads /models/exterior/hotel.glb when present. */
export function HotelExterior({ loadingLabel, placeholderBadge }: Props) {
  return (
    <HotelModel
      path={MODEL_PATHS.exterior}
      loadingLabel={loadingLabel}
      placeholder={<PlaceholderBuilding badge={placeholderBadge} />}
    />
  );
}
