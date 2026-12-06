"use client";

import { MODEL_PATHS } from "@/lib/models";
import { HotelModel } from "./HotelModel";
import { PlaceholderRoom } from "./Placeholders";

interface Props {
  loadingLabel: string;
  placeholderBadge: string;
}

/** Room interior preview. Loads /models/interiors/room-standard.glb when present. */
export function RoomPreview({ loadingLabel, placeholderBadge }: Props) {
  return (
    <HotelModel
      path={MODEL_PATHS.room}
      loadingLabel={loadingLabel}
      placeholder={<PlaceholderRoom badge={placeholderBadge} />}
    />
  );
}
