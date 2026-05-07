'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const NUMBERS = [
  { value: 184_000, label: 'Images processed', suffix: '+' },
  { value: 12_400, label: 'Studios using it', suffix: '' },
  { value: 99.9, label: 'On-device runs', suffix: '%' },
  { value: 0, label: 'Bytes uploaded', suffix: '' },
];

const QUOTES = [
  {
    body: 'Replaced three tabs and a desktop app. Compression alone saves us 40% on storage.',
    name: 'Mira Halász',
    role: 'Art director, Studio Nord',
  },
  {
    body: 'I trust it because it can\'t leak — it never sees the file. Game changer for client work.',
    name: 'Diego Palomares',
    role: 'Brand designer, Independent',
  },
  {
    body: 'The batch rename + ZIP flow is the fastest I\'ve used. Period.',
    name: 'Yuki Sato',
    role: 'Photographer, 35MM',
  },
];

export function SocialProof() {
  return (
    <section id="numbers" className="ink-border-b bg-paper dark:bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 mb-3">
              Numbers / 03
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl tracking-tightest font-bold">
              Trusted by people who care about{' '}
              <span className="serif-italic font-normal">privacy.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px ink-border bg-ink dark:bg-paper mb-14">
          {NUMBERS.map((s) => (
            <div key={s.label} className="bg-paper dark:bg-ink p-5 sm:p-6">
              <Counter to={s.value} suffix={s.suffix} />
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-300">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-px ink-border bg-ink dark:bg-paper">
          {QUOTES.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-paper dark:bg-ink p-6 sm:p-8"
            >
              <span className="serif-italic text-5xl leading-none text-ink-500 dark:text-ink-300">"</span>
              <blockquote className="mt-2 text-[15px] leading-relaxed">{q.body}</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-ink-200 dark:border-ink-700">
                <p className="text-sm font-semibold">{q.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-300 mt-0.5">
                  {q.role}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ to, suffix }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        const start = performance.now();
        const dur = 1200;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(to * eased);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  const display =
    to >= 1000
      ? Math.round(n).toLocaleString()
      : to % 1 !== 0
        ? n.toFixed(1)
        : Math.round(n).toString();
  return (
    <p ref={ref} className="font-sans text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
      {display}
      <span className="text-ink-400">{suffix}</span>
    </p>
  );
}
