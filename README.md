# The most important tool in the AI era isn't AI. It's Git.

Slides for Mohammad Sani Bello's talk at **DevFest Yola 2026** (GDG Yola, American University of Nigeria, 5 December 2026).

Built with React, Vite and Motion as a website, so it can be opened on any computer at the venue and shared with everyone afterwards.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Presenting

| Key | Action |
| --- | --- |
| `→` `↓` `PageDown` `Space` | Next click / next slide (clickers work) |
| `←` `↑` `PageUp` | Back |
| `F` | Fullscreen |
| `P` | Open the presenter window (notes, next slide, timer) |
| `B` or `.` | Black screen |
| `Home` / `End` | First / last slide |

On the video slide, `Space`, `Enter` or `K` play and pause the video. Arrows and clickers still change slides.

The presenter window stays in sync with the main window. Drag it to your laptop screen and keep the main window fullscreen on the projector. Syncing needs both windows on the same `http://` address (deployed site or `npm run preview`), not the USB file.

## Before the talk: add your media

Put these files in `public/media/` (keep the names). Until they exist, the slides show a clear placeholder card instead of a broken image.

| File | Slide | What |
| --- | --- | --- |
| `last-year.png` | 2 | Screenshot of last year's photo-sharing app |
| `demo.mp4` | 12 | 60–90 s recording: AI breaks the gallery, `git restore .` brings it back |
| `broken.png` | 12 (fallback) | Screenshot of the broken gallery |
| `restored.png` | 12 (fallback) | Screenshot of the restored gallery |

If `demo.mp4` is missing or fails to play, slide 12 automatically shows the two screenshots instead.

Set `deckUrl` in `src/config.ts` to the deployed address so the QR code on the last slide points to it. If it's empty, the QR code uses whatever address the deck is opened from.

## Deploy

```bash
npm run build      # outputs dist/
```

Cloudflare Pages or Vercel: build command `npm run build`, output directory `dist`.

Slide 21 reads the commit count from this repo's own Git history at build time. Hosts that do a shallow clone will show a smaller number, so for the real count, build locally and upload `dist/` (for example `npx wrangler pages deploy dist`).

## Offline backup (USB stick)

```bash
npm run build:usb  # outputs dist-usb/index.html + dist-usb/media/
```

Copy the whole `dist-usb` folder to a USB stick. Double-click `index.html` on any computer with Chrome or Edge. No internet and no server needed; fonts and code are inside the file.

## Project layout

```
src/
  config.ts          deck URL, speaker details, media paths
  deck/              engine: stage scaling, navigation, presenter view
  components/ui.tsx  poster band, frame, reveal, terminal, media
  slides/            the 23 slides, grouped by act
  slides/index.tsx   slide order, click counts, timings, presenter notes
scripts/gitlog.mjs   writes the repo's history for slide 21
```

The full script lives in the doc "DevFest Yola 2026: Slides and Script".
