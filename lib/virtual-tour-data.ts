import type { RoomCategory } from "@/types";

/**
 * CONCEPTUAL / DEMO DATA ONLY.
 *
 * None of this describes the real hotel. The number of floors, the number of
 * room markers per floor and their positions are placeholders for building
 * and testing the interface. Replace with official architectural data once
 * the hotel provides it.
 */
export const DEMO_FLOOR_COUNT = 6;

export const ROOM_CATEGORIES: RoomCategory[] = ["standard", "deluxe", "suite"];

export interface DemoRoom {
  id: string;
  /** 1-based marker number within the floor. */
  number: number;
  category: RoomCategory;
  position: [number, number, number];
}

const SLOTS: ReadonlyArray<readonly [number, number]> = [
  [-3.75, -1.9],
  [-1.25, -1.9],
  [1.25, -1.9],
  [3.75, -1.9],
  [-3.75, 1.9],
  [-1.25, 1.9],
  [1.25, 1.9],
  [3.75, 1.9],
];

const cache = new Map<number, DemoRoom[]>();

export function demoRoomsForFloor(floorIndex: number): DemoRoom[] {
  const hit = cache.get(floorIndex);
  if (hit) return hit;
  const rooms = SLOTS.map(([x, z], i) => ({
    id: `f${floorIndex + 1}-d${i + 1}`,
    number: i + 1,
    category: ROOM_CATEGORIES[(i + floorIndex) % ROOM_CATEGORIES.length],
    position: [x, 0.65, z] as [number, number, number],
  }));
  cache.set(floorIndex, rooms);
  return rooms;
}

export function findDemoRoom(floorIndex: number, id: string | null): DemoRoom | null {
  if (!id) return null;
  return demoRoomsForFloor(floorIndex).find((r) => r.id === id) ?? null;
}
