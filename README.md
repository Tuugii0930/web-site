# corporate-hotel-3d

Premium redesign concept for **The Corporate Hotel & Convention Centre**,
Ulaanbaatar (official site: https://www.corporatehotel.mn/).
This is **Phase 1**: frontend foundation, 3D architecture, localisation and
Supabase-ready structure. Booking and payments are NOT implemented yet.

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
                     RoomPreview, CameraController, ModelLoader, Placeholders
  navigation/        Navbar, LanguageSwitcher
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
