'use client';

import { motion } from 'framer-motion';

const FEATURES = [
  {
    n: '01',
    title: 'Compress',
    sub: 'quality / target size',
    body: 'Dial quality with a slider, or set a target file size and let PixelLab binary-search the best encoder settings to land within five percent.',
    accent: 'lime',
  },
  {
    n: '02',
    title: 'Convert',
    sub: 'png · jpeg · webp · avif',
    body: 'AVIF for the smallest payload. WebP for compatibility. JPEG when you need it everywhere. PNG when you need every pixel.',
    accent: 'paper',
  },
  {
    n: '03',
    title: 'Crop',
    sub: 'free + ratio presets',
    body: 'Free crop, square, 4:5, 16:9, 9:16, 3:2 — plus social presets for Instagram, TikTok, YouTube, LinkedIn.',
    accent: 'paper',
  },
  {
    n: '04',
    title: 'Adjust',
    sub: 'light · color · grain',
    body: 'Brightness, contrast, saturation, temperature, hue, blur, grayscale, sepia, invert, pixelate. Every slider is non-destructive.',
    accent: 'coral',
  },
  {
    n: '05',
    title: 'Cut out',
    sub: 'background removal',
    body: 'Local AI strips backgrounds without leaving the page. Replace with a flat color, transparency, or your own image.',
    accent: 'paper',
  },
  {
    n: '06',
    title: 'Watermark',
    sub: 'text · position · opacity',
    body: 'Stamp your name, a logo, or a copyright into the corner of every export. Five positions, dial-in opacity.',
    accent: 'paper',
  },
  {
    n: '07',
    title: 'Batch',
    sub: 'queue · rename · zip',
    body: 'Drop a folder. Apply settings to all. Configurable concurrency, batch rename pattern, ZIP download with structure.',
    accent: 'lime',
  },
  {
    n: '08',
    title: 'Privacy',
    sub: 'on-device, zero server',
    body: 'Every operation runs in your browser. Your images never leave your device. No accounts, no telemetry, no surprises.',
    accent: 'paper',
  },
];

export function Features() {
  return (
    <section id="features" className="ink-border-b bg-paper dark:bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-16 sm:py-24">
        <header id="index" className="grid lg:grid-cols-12 gap-6 mb-12 sm:mb-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 mb-3">
              Index / 02
            </p>
            <h2 className="font-sans text-4xl sm:text-5xl tracking-tightest leading-[0.95] font-bold">
              Eight tools.<br />
              <span className="serif-italic font-normal">One toolkit.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:pt-3">
            <p className="text-base sm:text-lg leading-relaxed text-ink-500 dark:text-ink-200 max-w-2xl">
              Most image tools are a website wrapped around someone else's API. PixelLab is the opposite:
              every operation lives in your browser, available the moment a page finishes loading.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px ink-border bg-ink dark:bg-paper">
          {FEATURES.map((f, i) => (
            <FeatureCell key={f.n} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

const ACCENT_BG = {
  lime: 'group-hover:bg-lime',
  coral: 'group-hover:bg-coral',
  paper: 'group-hover:bg-paper-100 dark:group-hover:bg-ink-800',
};

function FeatureCell({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      className={`group relative bg-paper dark:bg-ink p-6 sm:p-8 transition-colors duration-200 cursor-default min-h-[260px] flex flex-col ${ACCENT_BG[feature.accent]}`}
    >
      <div className="flex items-baseline justify-between mb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 group-hover:text-ink dark:group-hover:text-ink">
          {feature.n}
        </span>
        <motion.span
          initial={false}
          whileHover={{ x: 4 }}
          className="font-mono text-[11px] opacity-0 group-hover:opacity-100 transition-opacity text-ink"
        >
          →
        </motion.span>
      </div>

      <h3 className="font-sans text-3xl tracking-tight font-bold mb-1 group-hover:text-ink">
        {feature.title}
      </h3>
      <p className="serif-italic text-ink-500 dark:text-ink-300 group-hover:text-ink mb-4 text-sm">
        {feature.sub}
      </p>
      <p className="text-[13px] leading-relaxed text-ink-500 dark:text-ink-200 group-hover:text-ink mt-auto">
        {feature.body}
      </p>
    </motion.div>
  );
}
