'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { GradientButton } from '@/components/ui/gradient-button';

export function Hero() {
  return (
    <section className="relative ink-border-b">
      <div className="absolute inset-0 dot-paper opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-2 mb-8"
            >
              <span className="stamp bg-paper">№ 001 / Editor</span>
              <span className="stamp bg-lime">No upload</span>
              <span className="stamp">v0.1 · Beta</span>
            </motion.div>

            <h1 className="font-sans tracking-tightest text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] font-bold">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="block"
              >
                A darkroom
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="block"
              >
                for the <span className="serif-italic font-normal">browser.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-ink-500 dark:text-ink-200"
            >
              Compress, convert, crop, retouch, watermark and remove backgrounds —
              a complete image studio that runs entirely on your device.
              Nothing uploads. Nothing tracks. Nothing lingers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <GradientButton as={Link} href="/tool" size="lg" variant="primary">
                Open the editor
                <span className="text-lg leading-none">→</span>
              </GradientButton>
              <GradientButton as="a" href="#features" size="lg" variant="ghost">
                Read the index
              </GradientButton>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 30, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 relative"
          >
            <SpecimenCard />

            <motion.div
              initial={{ rotate: 8, scale: 0 }}
              animate={{ rotate: -6, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.6, type: 'spring' }}
              className="absolute -top-4 -left-6 ink-border bg-lime px-2 py-1 shadow-brut-sm"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider font-bold">⌘ click to drop</span>
            </motion.div>
          </motion.aside>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px ink-border bg-ink dark:bg-paper">
          <Stat label="Local-only" value="100%" />
          <Stat label="Formats out" value="04" />
          <Stat label="Models offline" value="01" />
          <Stat label="Bytes uploaded" value="00" />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-paper dark:bg-ink px-4 py-5 sm:p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 mb-2">
        {label}
      </p>
      <p className="font-sans text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">{value}</p>
    </div>
  );
}

const IMG_URL = 'https://picsum.photos/seed/pixellab-vol01/640/720';

function SpecimenCard() {
  const split = useMotionValue(18);
  const clipPath = useMotionTemplate`inset(0 0 0 ${split}%)`;
  const sliderLeft = useMotionTemplate`${split}%`;

  useEffect(() => {
    const ctrl = animate(split, [18, 82, 82, 18], {
      duration: 7,
      times: [0, 0.45, 0.55, 1],
      repeat: Infinity,
      ease: 'easeInOut',
    });
    return () => ctrl.stop();
  }, [split]);

  return (
    <div className="paper-card shadow-brut-lg p-5 origin-bottom-right">
      <div className="aspect-[4/5] ink-border relative overflow-hidden bg-ink">
        <div className="absolute top-0 left-0 right-0 z-20 ink-border-b bg-paper px-2 py-1 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider">photo.jpg</span>
          <span className="font-mono text-[10px]">2400×3000</span>
        </div>

        <div className="absolute top-7 bottom-0 inset-x-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-coral via-coral-400 to-lime" aria-hidden />

          <img
            src={IMG_URL}
            alt=""
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'saturate(0.55) brightness(0.85) contrast(0.92)' }}
          />
          <motion.img
            src={IMG_URL}
            alt=""
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: 'saturate(1.4) contrast(1.12) brightness(1.05)',
              clipPath,
            }}
          />
          <motion.div
            className="absolute top-0 bottom-0 w-px bg-lime"
            style={{ left: sliderLeft }}
          >
            <span className="absolute top-2 left-1/2 -translate-x-1/2 ink-border bg-lime text-ink px-1 py-0.5 font-mono text-[10px] leading-none">
              ⇆
            </span>
          </motion.div>

          <span className="absolute top-2 left-2 stamp bg-paper">BEFORE</span>
          <span className="absolute top-2 right-2 stamp bg-lime text-ink">AFTER</span>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="stamp bg-paper">WebP</span>
            <span className="stamp bg-lime">−68%</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
          Specimen / 01
        </p>
        <p className="font-mono text-[11px] tabular-nums">2.4MB → 768KB</p>
      </div>
    </div>
  );
}
