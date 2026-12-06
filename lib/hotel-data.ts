/**
 * Non-translatable hotel data (links, asset paths).
 *
 * RULE: only put verified facts here. Do not add room prices, ratings, floor
 * counts or facility claims until the hotel confirms them.
 */
export const HOTEL = {
  name: "The Corporate Hotel & Convention Centre",
  city: "Ulaanbaatar",
  country: "Mongolia",
  officialUrl: "https://www.corporatehotel.mn/",
  mapSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Corporate+Hotel+Convention+Centre+Ulaanbaatar",
} as const;

export const IMAGES = {
  hero: "/images/hero/hero.jpg",
  experience: "/images/experience/exterior-static.jpg",
  rooms: [
    ["/images/rooms/standard-1.jpg", "/images/rooms/standard-2.jpg", "/images/rooms/standard-3.jpg"],
    ["/images/rooms/deluxe-1.jpg", "/images/rooms/deluxe-2.jpg", "/images/rooms/deluxe-3.jpg"],
    ["/images/rooms/suite-1.jpg", "/images/rooms/suite-2.jpg", "/images/rooms/suite-3.jpg"],
  ],
  dining: ["/images/dining/restaurant.jpg", "/images/dining/lounge.jpg"],
  facilities: [
    "/images/facilities/pool.jpg",
    "/images/facilities/fitness.jpg",
    "/images/facilities/spa.jpg",
    "/images/facilities/sauna.jpg",
  ],
  events: ["/images/events/conference.jpg", "/images/events/event.jpg"],
} as const;

export const SECTION_IDS = [
  "home",
  "about",
  "rooms",
  "dining",
  "facilities",
  "events",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
