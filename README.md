# corporate-hotel-3d

Premium redesign concept for **The Corporate Hotel & Convention Centre**,
Ulaanbaatar (official site: https://www.corporatehotel.mn/).
**Phase 1:** frontend foundation, 3D architecture, localisation, Supabase-ready structure.
**Phase 2:** interactive virtual tour (exterior, floor explorer, room viewer).
Booking and payments are NOT implemented yet.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS 3 · Three.js ·
React Three Fiber · drei · GSAP (ScrollTrigger) · Framer Motion ·
Lucide React · Supabase (client layer only)

## Run locally

```bash
npm install
cp .env.example .env.local   # optional in Phase 1
npm run dev                  # http://localhost:3000
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build && npm start
```

Requires Node 18.17+ (Node 20 recommended).

## Structure

```
app/                 layout, page, global styles
components/
  3d/                HotelScene, HotelModel, HotelExterior, FloorPlanScene,
                     RoomPreview, InteractiveFloorScene, RoomHotspot,
                     CameraController, ModelLoader, Placeholders
  navigation/        Navbar, LanguageSwitcher
  virtual-tour/      VirtualTourNavigation, FloorSelector, RoomCategorySelector,
                     RoomInformationPanel, VirtualTourControls (+ CameraPresetSelector)
  rooms/             RoomCard, RoomDialog, RoomGallery
  sections/          Hero, About, HotelExperience, Rooms, Dining,
                     Facilities, Events, Contact, Footer
  ui/                Button, ImageSlot, Reveal, SectionHeading, SkipLink
hooks/               useGsap, useRenderMode, useModelAvailable, useInView, useActiveSection
lib/                 gsap, models, hotel-data, utils, supabase/
locales/             mn.ts (source of truth), en.ts, index.ts
types/               shared types, Supabase database types (placeholder)
public/models        GLB files (see public/models/README.md)
public/images        photos (see public/images/README.md)
```

## How the 3D system works

- `HotelScene` is loaded lazily (`next/dynamic`, `ssr: false`) only when the
  3D section nears the viewport, so Three.js stays out of the initial bundle.
- `HotelModel` checks the GLB exists, shows a progress loader while it
  downloads, and falls back to a labelled placeholder if it is missing or
  fails. Replace a file in `public/models/` to swap a model; no code changes.
- Paths live in `lib/models.ts`, with camera presets per view.
- Lighting uses a local `Environment` made from `Lightformer`s (no external
  HDR download), directional shadows and contact shadows.
- Static fallback image on mobile/coarse-pointer, low-memory or few-core
  devices, Save-Data, no WebGL, or a lost WebGL context. Users can opt in
  with the "Load 3D" button where WebGL exists.
- Text inside the Canvas is passed as props, because React context does not
  cross the R3F boundary.

## GSAP and Framer Motion

GSAP handles scroll-driven effects (hero parallax, reveals, 3D camera intro)
on dedicated wrapper elements. Framer Motion handles navigation, buttons,
cards, dialogs and tab pills. They never animate the same element.
`prefers-reduced-motion` disables GSAP effects and shortens CSS transitions.

## Localisation

Mongolian is default. `locales/mn.ts` defines the shape; `locales/en.ts` must
match it (type-checked). Choice is stored in `localStorage` and `<html lang>`
updates. Add a language by creating a locale file and registering it in
`locales/index.ts` and `types/index.ts`.

## Supabase

`lib/supabase/client.ts` builds a browser client from
`NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` and returns
`null` when unset. Never put a service-role key in a `NEXT_PUBLIC_` variable.
Bookings and payments belong in Phase 2 behind server routes.

## Content integrity

Nothing about prices, ratings, floor counts or room layouts is invented.
Items drawn from third-party listings (address, restaurant names, room
names) are marked "awaiting verification" in the UI. Phone number is
intentionally not shown until confirmed.

## Missing assets and info from the hotel

- Verified address, phone, email, map coordinates
- Room types with descriptions and photography
- Restaurant/lounge details, menus and opening hours
- Pool, fitness, SPA, sauna photos and details
- Conference/event hall details and photos
- Architectural references (CAD/BIM/drawings) to produce the GLB models
- Logo files and brand guidelines, if they should replace the text logotype

## Deploy to GitHub Pages

The site is a static export (`output: "export"`). A GitHub Actions workflow
(`.github/workflows/deploy.yml`) builds and publishes it on every push to `main`.

1. Push this project to the **root** of the repository (`package.json` must be at the top level).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`; the site appears at `https://USER.github.io/REPO/`.

Do not use "Deploy from a branch": GitHub would only render the README.
For a local build with a base path: `NEXT_PUBLIC_BASE_PATH=/REPO npm run build`.

## Virtual tour (Phase 2)

Section `#experience` has three views, switched with the tab bar (arrow keys,
Home/End work) or by the exterior hotspots:

1. **Exterior**: orbit (drag), zoom (wheel/pinch/buttons), reset, fullscreen,
   4 camera presets, two hotspots (tower opens floors, podium moves the camera).
2. **Floors**: floor selector (click or Up/Down arrows), animated floor change,
   clickable room markers (also keyboard-focusable), room information panel,
   back to exterior.
3. **Room**: category selector (Standard / Deluxe / Premium Suite), orbit,
   zoom, reset, 2 presets, information panel.

### Conceptual data, not real data

The glass tower, its floor count (`DEMO_FLOOR_COUNT` in
`lib/virtual-tour-data.ts`), the 8 room markers per floor and the room
volumes are **invented placeholders**. Every scene carries a visible
"concept" label and the UI repeats it. Nothing here describes the real hotel.
No floor plan, room position, size, furniture or feature was invented as fact.

### Replacing conceptual models with official GLB files

Put official files at these paths (no code change needed):

| View | Path |
| --- | --- |
| Exterior | `public/models/exterior/hotel.glb` |
| Floor N | `public/models/floors/floor-01.glb`, `floor-02.glb`, ... |
| Standard room | `public/models/interiors/room-standard.glb` |
| Deluxe room | `public/models/interiors/room-deluxe.glb` |
| Premium Suite | `public/models/interiors/room-suite.glb` |

Behaviour once a file exists: that view shows the model instead of the
placeholder, the conceptual label disappears, and conceptual hotspots/demo
room markers are hidden (their positions would not match the real model).
When official floors exist, set `DEMO_FLOOR_COUNT` to the real floor count
and replace the demo room data with official data, then add real hotspots.
Retune `VIEW_PRESETS` and `ORBIT_LIMITS` in `lib/models.ts` for the real scale
(metres, Y-up). Only the model of the current view is ever downloaded.

### Performance and accessibility

- Three.js loads lazily and only when the section nears the viewport.
- Rendering pauses when the scene is off-screen (`frameloop="never"`).
- `AdaptiveDpr` plus orbit `regress`; each viewer clones the cached GLTF scene
  and shared GPU resources stay in drei's cache (see maintenance notes).
- `prefers-reduced-motion`: camera moves and transitions become instant.
- Static image fallback without WebGL, on Save-Data / low-power devices
  (opt-in "Load 3D" button), or after a lost WebGL context.
- Controls are real buttons with 44px touch targets and localized labels.

### How to test

`npm run dev`, open the 3D section, then: drag/zoom, press each preset,
reset, fullscreen (desktop), click the tower hotspot, pick floors with
the mouse and with Up/Down, click room markers, press "View interior",
switch categories, use the back button, switch MN/EN, enable
"Reduce motion" in the OS, and disable WebGL (or use a phone) to see the
fallback.


## Phase 2 maintenance notes

- GLTF assets are cached by drei. `HotelModel` clones the cached scene graph for
  each viewer and intentionally does not dispose shared geometry, materials or
  textures when a view unmounts. Disposing cached resources can break a later
  visit to the same view.
- The supplied archive did not contain `package-lock.json`. Generate and commit
  one with `npm install` in an environment with npm registry access. Once it is
  committed, change the GitHub Actions install step to `npm ci` and enable the
  setup-node npm cache.
- A production build and TypeScript/lint checks could not be run in the review
  environment because dependencies were not installed and the npm registry was
  unreachable. Run `npm install`, `npm run typecheck`, `npm run lint`, and
  `npm run build` before deployment.
