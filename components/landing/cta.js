'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GradientButton } from '@/components/ui/gradient-button';

export function CTA() {
  return (
    <section className="relative ink-border-b bg-ink text-paper dark:bg-paper dark:text-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-300 dark:text-ink-500 mb-4">
              Begin / 04
            </p>
            <h2 className="font-sans text-5xl sm:text-7xl tracking-tightest leading-[0.95] font-bold">
              Drop a file.<br />
              <span className="serif-italic font-normal">Skip the upload.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <p className="text-[15px] leading-relaxed text-ink-200 dark:text-ink-500">
              The editor is ready. No account, no install. Open it and drop an image — or paste one with ⌘V.
            </p>
            <GradientButton as={Link} href="/tool" size="lg" variant="primary" className="w-fit">
              Open the editor
              <span className="text-lg leading-none">→</span>
            </GradientButton>
          </motion.div>
        </div>
      </div>

      <div className="ticker-strip h-3" />
    </section>
  );
}
