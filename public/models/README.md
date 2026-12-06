# 3D models

Drop real GLB files here. No code changes are needed. Until a file exists the
site shows a clearly labelled temporary placeholder.

| File | Used by |
| --- | --- |
| `exterior/hotel.glb` | Exterior view (`HotelExterior`) |
| `floors/floor-01.glb` | Floor plan view (`FloorPlanScene`) |
| `interiors/room-standard.glb` | Room view (`RoomPreview`) |

Model only from verified architectural references (drawings, BIM/CAD or a
site survey supplied by the hotel). Do not guess dimensions, floor count,
window placement or room layouts.

Tips: export as binary glTF (.glb), compress textures (KTX2/WebP), keep each
file under ~10 MB, and use metres with Y-up. After adding a model, retune the
camera presets in `lib/models.ts`.
