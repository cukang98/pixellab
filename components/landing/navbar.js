'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Logo, Wordmark } from '@/components/ui/logo';
import { ThemeToggle } from '@/components/theme-toggle';

const links = [
  { href: '#index', label: 'Index' },
  { href: '#features', label: 'Tools' },
  { href: '#numbers', label: 'Numbers' },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 ink-border-b bg-paper dark:bg-ink"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
          <Logo className="h-7 w-7 text-ink dark:text-paper" />
          <Wordmark />
          <span className="hidden sm:inline-flex stamp ml-2">Vol. 01</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm px-3 py-2 cursor-pointer hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/tool"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 px-3 ink-border bg-lime text-ink hover:shadow-brut hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="font-mono text-xs uppercase tracking-wider">Open editor</span>
            <span className="text-base leading-none">→</span>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
