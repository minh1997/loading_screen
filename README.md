# Now Loading – Christmas edition 🎄

A 30-second loading screen (1920×1080, 60fps, seamless loop) made with [Remotion](https://www.remotion.dev/).
Every visual is an SVG drawn in code — no external images needed.

A brown-haired chibi girl ("><" eyes, rosy cheeks) in a Santa coat, Santa hat and green scarf
chases a **smiling golden star** through a snowy village at dusk.

## Running

```bash
npm install
npm run dev          # open Remotion Studio to preview & tweak
npm run render       # export out/loading.mp4
```

Other commands:

| Command | Result |
| --- | --- |
| `npm run render:gingerbread` | The girl chases a **gingerbread cookie** |
| `npm run render:present` | The girl chases a bouncing **gift box** |
| `npm run render:webm` | Export WebM (VP9) – lightweight, good for embedding on the web |
| `npm run still` | Export a single PNG frame |
| `npm run typecheck` | Type-check the project with `tsc` |

Props can be changed directly in the Studio: `target` (`star` / `gingerbread` / `present`) and `text`.

## Storyboard (frames @60fps)

| Frames | What happens |
| --- | --- |
| 0 – 120 | Still scene, falling snow; Santa's sleigh flies across the moon |
| 120 – 500 | The star drops in from the right, bounces to the left and disappears |
| 500 – 760 | The girl runs in from the right, chasing it |
| 760 – 900 | She loses track of it, looks left and right, a "?" appears |
| 830 – 960 | The star comes back and leaps over her head → "!" |
| 960 – 1420 | Chase to the right, including one missed pounce |
| 1480 – 1800 | Miniature chase on the far hill |

Tweak timings and trajectories in `src/timeline.ts`.

## Structure

```
src/
  index.ts / Root.tsx        registers the "LoadingScreen" composition
  LoadingScreen.tsx          stacks the scene layers
  constants.ts               sizes, colors, ground lines
  timeline.ts                per-frame poses of the girl and the target
  components/
    Sky.tsx                  dusk sky, moon, stars, pink clouds
    Sleigh.tsx               sleigh + reindeer silhouette
    Landscape.tsx            mountains, village, Christmas trees, snowfield, string lights
    Snow.tsx                 two layers of falling snow (seamless loop)
    LoadingText.tsx          bouncing "Now Loading" text + Santa hat
    SantaGirl.tsx            the chibi character (SVG; run / stand / pounce poses, head turn)
    Characters.tsx           places the characters, shadows, sparkle trail, ?/! bubbles
    targets/Targets.tsx      star / gingerbread cookie / gift box
```

## Notes

- The "Mountains of Christmas" font is loaded from Google Fonts at render time; without network access it falls back to a backup font after 4 seconds.
- Every looping motion (snow, stars, lights, clouds) has a period that divides 1800 frames, so the video loops forever without a visible jump.
