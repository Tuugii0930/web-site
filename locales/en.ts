import type { Dictionary } from "@/types";

export const en: Dictionary = {
  meta: {
    title: "The Corporate Hotel & Convention Centre | Ulaanbaatar",
    description:
      "The Corporate Hotel & Convention Centre, Ulaanbaatar. A redesign concept with an interactive 3D experience.",
  },
  common: {
    skipToContent: "Skip to main content",
    imagePending: "Image pending",
    pendingBadge: "Awaiting verification",
    close: "Close",
    previous: "Previous",
    next: "Next",
  },
  nav: {
    home: "Home",
    about: "About",
    rooms: "Rooms",
    dining: "Dining",
    facilities: "Facilities",
    events: "Events",
    contact: "Contact",
    bookNow: "Book Now",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    primaryNav: "Primary navigation",
  },
  hero: {
    eyebrow: "Ulaanbaatar · Mongolia",
    title: "The Corporate Hotel",
    subtitle: "& Convention Centre",
    tagline: "A new way to experience Ulaanbaatar.",
    cta: "Explore rooms",
    ctaSecondary: "3D tour",
    scroll: "Scroll",
  },
  about: {
    eyebrow: "About",
    title: "Meetings, leisure and hospitality",
    body1:
      "The Corporate Hotel & Convention Centre is a hotel and convention centre operating in Ulaanbaatar, the capital of Mongolia.",
    body2:
      "This website is Phase 1 of a project to redesign the official site with a modern, 3D-enabled experience. All details will be finalised once confirmed by the hotel.",
  },
  experience: {
    eyebrow: "3D experience",
    title: "Explore the building in three dimensions",
    body: "Drag to orbit, scroll to zoom. The shape currently shown is a temporary placeholder and does not represent the real building's dimensions, floors or room layout.",
    viewsLabel: "Choose a 3D view",
    views: {
      exterior: "Exterior",
      floor: "Floor plan",
      room: "Room",
    },
    hint: "Drag to orbit · Scroll to zoom",
    loading: "Loading 3D model",
    placeholderBadge: "TEMPORARY PLACEHOLDER · not the real building",
    fallbackTitle: "Static view",
    fallbackLowPower:
      "3D was turned off automatically on this device to save performance and battery.",
    fallbackNoWebgl: "Your browser does not support WebGL, so 3D cannot be shown.",
    fallbackError: "The 3D view could not be loaded.",
    loadAnyway: "Load 3D",
    sceneLabel: "Building 3D model (temporary)",
  },
  rooms: {
    eyebrow: "Rooms & Suites",
    title: "Rooms",
    lead: "Room types, counts and rates will be published once confirmed by the hotel.",
    explore: "Explore room",
    gallery: "Gallery",
    detailNote:
      "This room's description, furnishing and photography will be added once supplied by the hotel. The slots below are reserved.",
    items: [
      {
        name: "Standard",
        desc: "Description and furnishing details coming soon.",
      },
      {
        name: "Deluxe",
        desc: "Description and furnishing details coming soon.",
      },
      {
        name: "Premium Suite",
        desc: "Description and furnishing details coming soon.",
      },
    ],
  },
  dining: {
    eyebrow: "Dining & Bar",
    title: "Restaurants",
    lead: "Menus and opening hours will be added once confirmed by the hotel.",
    items: [
      {
        name: "The Chairman Restaurant",
        tag: "Restaurant",
        desc: "Restaurant. More details coming soon.",
      },
      {
        name: "View Lounge",
        tag: "Lounge bar",
        desc: "Lounge bar. More details coming soon.",
      },
    ],
  },
  facilities: {
    eyebrow: "Facilities",
    title: "Relax and restore",
    lead: "Opening hours and access conditions will be confirmed by the hotel.",
    items: [
      { name: "Swimming pool", desc: "Pool details coming soon." },
      { name: "Fitness", desc: "Fitness details coming soon." },
      { name: "SPA", desc: "SPA details coming soon." },
      { name: "Sauna", desc: "Sauna details coming soon." },
    ],
  },
  events: {
    eyebrow: "Meetings & Events",
    title: "Meetings, conferences and events",
    lead: "Hall details, capacities and equipment will be published once supplied by the hotel.",
    items: [
      {
        name: "Conference facilities",
        desc: "Space for meetings and conferences. More details coming soon.",
      },
      {
        name: "Event photography",
        desc: "Real event photography will be placed here.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Get in touch",
    addressLabel: "Address",
    address: "Chinggis Avenue 9-2, Sukhbaatar District, Ulaanbaatar, Mongolia",
    addressNote:
      "Taken from a third-party listing; must be verified with the hotel.",
    phoneLabel: "Phone",
    phoneValue: "Awaiting verification",
    websiteLabel: "Official website",
    openOfficial: "Go to the official website",
    bookingTitle: "Reservations",
    bookingNote:
      "Online booking arrives in Phase 2. For now, please contact the hotel through its official website.",
    mapTitle: "Location",
    mapNote: "The exact map position will be refined once the address is verified.",
    openMap: "Search on Google Maps",
  },
  tour: {
    navLabel: "Virtual tour views",
    back: "Back",
    backToExterior: "Back to exterior",
    backToFloors: "Back to floors",
    conceptTag: "Concept · demo",
    conceptBanner:
      "Conceptual / demo visualisation. It does not represent the real building, floors or room layout.",
    officialModelNote:
      "An official model is loaded. Detailed floor and room information will be connected once confirmed by the hotel.",
    announceView: "View: {view}",
    loadingScene: "Preparing the 3D scene",
    controls: {
      label: "Camera controls",
      reset: "Reset camera",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit fullscreen",
      presetsLabel: "Camera presets",
    },
    presets: {
      overview: "Overview",
      front: "Front",
      aerial: "Aerial",
      side: "Side",
      angled: "Angled",
      top: "Top",
      corner: "Corner",
    },
    exterior: {
      towerHotspot: "Explore floors (concept)",
      podiumHotspot: "Move closer to the base (concept)",
    },
    floors: {
      selectorLabel: "Select floor",
      floorLabel: "Concept floor {n}",
      roomMarker: "Demo room {n}",
      hint: "Select a room marker to see its information.",
      demoNote:
        "Floor count and room positions are sample (demo) data and are not the hotel's real plan.",
    },
    room: {
      categoryLabel: "Room category",
      conceptBody:
        "This is a conceptual visualisation. Room size, furniture and equipment details will be added once confirmed by the hotel.",
      viewInterior: "View interior",
      closePanel: "Close information",
      demoRoomEyebrow: "Demo room",
      demoRoomBody:
        "This marker is a sample and does not represent a real room position. Category: {category}.",
    },
  },
  footer: {
    note: "Redesign concept. Not the official website.",
    rights: "All rights belong to their respective owners.",
    backToTop: "Back to top",
  },
};
