'use client';

import Link from 'next/link';
import { Logo, Wordmark } from '@/components/ui/logo';

const COLS = [
  {
    title: 'Editor',
    links: [
      { label: 'Open', href: '/tool' },
      { label: 'Shortcuts', href: '/tool#shortcuts' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    title: 'Read',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    title: 'Find us',
    links: [
      { label: 'GitHub', href: '#' },
      { label: 'Twitter', href: '#' },
      { label: 'Email', href: 'mailto:hi@pixellab.app' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-paper dark:bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-14">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Logo className="h-8 w-8 text-ink dark:text-paper" />
              <Wordmark className="text-xl" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-300">
              An on-device image studio. Built with the conviction that privacy is the default,
              not a feature.
            </p>
            <div className="mt-6 inline-flex items-center gap-2">
              <span className="stamp bg-lime">Local-only</span>
              <span className="stamp">MIT licensed</span>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-3 gap-6">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1 text-sm cursor-pointer hover:underline-wiggle"
                      >
                        {l.label}
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ink-border-t bg-paper dark:bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-300">
          <p>© {new Date().getFullYear()} PixelLab — Vol. 01</p>
          <p>Set in Geist & Instrument Serif · Printed on the open web</p>
        </div>
      </div>
    </footer>
  );
}
