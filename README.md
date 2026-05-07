# PixelLab

> A darkroom for the browser.

A privacy-first, client-side image studio. Compress, convert, crop, adjust, watermark, batch-process and remove backgrounds — all on your device. No uploads. No accounts. No tracking.

Built with **Next.js 14 (App Router) · JavaScript · Tailwind CSS · Framer Motion · Zustand**.

---

## Design language

PixelLab is set in an **editorial-brutalist** style:

- Warm paper background (`#FAF7F2`) and deep ink foreground (`#0E0E0C`)
- Hard 1.5px ink borders, brutalist `4px 4px 0` shadows on hover
- Electric lime (`#CCFF33`) and coral (`#FF5E3A`) accents — no gradients
- **Geist** for UI, **Geist Mono** for stamps and labels, **Instrument Serif** italic for editorial emphasis
- Asymmetric, magazine-style layouts numbered like sections of a journal

---

## Features

- 🌗 **Light / dark / system** themes
- 📰 **Editorial landing page** — typographic hero with offset specimen card, ticker marquee, 8-cell numbered feature grid, manifesto + testimonial wall, monolithic CTA
- 🖼️ **Editor** with three-pane workshop layout: batch list (left) · canvas + actions (center) · inspector (right)
- 🎯 **Inputs** — drag/drop, click, paste (`⌘V`), folder drop, URL fetch
- 🗜️ **Compression** — quality slider _or_ target file size (binary search)
- 🔁 **Conversion** — PNG, JPEG, WebP, AVIF
- ✂️ **Crop** — free + 1:1, 4:5, 16:9, 9:16, 3:2 + social presets
- 🎚️ **Adjust** — brightness, contrast, saturation, temperature, hue, blur, grayscale, sepia, invert, pixelate
- 💧 **Watermark** — text, opacity, 5 positions
- 🤖 **AI** — `@imgly/background-removal` integration (model loads on demand)
- 📦 **Batch** — concurrent queue, batch rename pattern (`{name}`, `{n}`, `{ext}`), ZIP download
- 🔎 **Preview** — before/after split, hold `Space` for original, zoom & pan
- ⌨️ **Shortcuts** — `⌘V` paste, `⌘Z`/`⌘Y` undo/redo, `1–5` filter presets
- 💾 **Auto-save** to localStorage
- 🎉 **Polish** — confetti on success, brutalist toasts with progress, animated counters, dot grid backgrounds, ticker tape divider

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build && npm run start
```

---

## Project structure

```
pixellab/
├─ app/
│  ├─ layout.js            # Geist + Instrument Serif fonts, metadata, JSON-LD
│  ├─ globals.css          # Design tokens, paper-card, ink borders, ticker, range
│  ├─ page.js              # Landing
│  ├─ tool/page.js         # Editor entry
│  └─ api/og/route.js      # Brutalist OG image (edge runtime)
├─ components/
│  ├─ theme-provider.js / theme-toggle.js
│  ├─ landing/
│  │  ├─ navbar.js · hero.js · marquee.js
│  │  ├─ features.js · social-proof.js · cta.js · footer.js
│  └─ tool/
│  │  ├─ tool-shell.js     # Three-pane workshop layout
│  │  ├─ uploader.js · preview.js · controls.js
│  │  ├─ action-bar.js · batch-list.js
│  └─ ui/
│     ├─ logo.js · glass-card.js (paper-card)
│     ├─ gradient-button.js (flat brutalist button)
│     ├─ slider.js · toast.js · skeleton.js · cookie-banner.js
├─ store/
│  ├─ image-store.js       # zustand: items, settings, history (undo/redo)
│  └─ toast-store.js
├─ utils/
│  ├─ image.js             # canvas pipeline, filters, pixelate, watermark, target-size search
│  ├─ download.js          # download single, zip, clipboard
│  └─ url-import.js
├─ public/favicon.svg
├─ tailwind.config.js
├─ next.config.js
└─ package.json
```

---

## Architecture

- **Pipeline** (`utils/image.js`): decode → resize → aspect-crop → CSS filter → pixelate → watermark → encode. Target-KB mode binary-searches quality.
- **Concurrency**: 3-worker queue across the items array.
- **Undo/Redo**: every `setSettings` snapshots into a 20-entry ring buffer.
- **Auto-save**: settings persist to `localStorage` after each batch run.
- **Privacy**: all processing happens via `URL.createObjectURL` on the client.

---

## Heavy AI features

The AI tab gates the heavy models behind explicit user action so the editor stays fast on first paint:

- **Background removal** — wire by calling `removeBackground(blob)` from `@imgly/background-removal` inside the click handler. Model is cached in IDB.
- **Face-aware crop** — load `face-api.js` `tinyFaceDetector`, pick the highest-confidence box, expand by 30%, then run the existing canvas pipeline with a custom crop rect.

Both buttons are wired to UI; only the model dispatch is stubbed.

---

## Deploy to Vercel

1. Push to GitHub.
2. Import at [vercel.com/new](https://vercel.com/new) — defaults are fine.
3. The OG route at `/api/og` runs on the **edge runtime** automatically.
4. No env vars required.

```bash
npm i -g vercel && vercel
```

---

## Roadmap

- [ ] Wire `@imgly/background-removal` to the AI tab
- [ ] Wire `face-api.js` for face-aware crop
- [ ] Move heavy filter math into a Web Worker
- [ ] HEIC import via `heic2any`
- [ ] ICO / TIFF output
- [ ] RGB curves editor
- [ ] Free-crop drag rectangle on canvas
- [ ] Settings export / import as JSON

---

## License

MIT.
