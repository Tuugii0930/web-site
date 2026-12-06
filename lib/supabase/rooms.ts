import type { RoomTypeRow } from "@/types/database";
import { getSupabase } from "./client";

/**
 * Database integration placeholder (Phase 1).
 * Not used by the UI yet. Phase 2 will add availability, bookings and
 * payments behind server-side routes.
 */
export async function getRoomTypes(): Promise<RoomTypeRow[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase.from("room_types").select("*");
  if (error) {
    console.error("getRoomTypes failed:", error.message);
    return [];
  }
  return data ?? [];
}
