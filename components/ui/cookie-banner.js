'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const KEY = 'pixellab.cookies.v1';

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      try { if (!localStorage.getItem(KEY)) setShow(true); } catch {}
    }, 1500);
    return () => clearTimeout(t);
  }, []);
  const accept = () => {
    try { localStorage.setItem(KEY, 'accepted'); } catch {}
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-50"
        >
          <div className="paper-card shadow-brut p-4 flex items-start gap-3">
            <span className="stamp bg-lime text-ink shrink-0">privacy</span>
            <div className="flex-1">
              <p className="text-sm font-semibold">Nothing leaves this device.</p>
              <p className="text-xs text-ink-500 dark:text-ink-300 mt-1 leading-relaxed">
                We use one localStorage entry to remember your editor settings — that's it. No cookies, no analytics, no servers.
              </p>
            </div>
            <button
              onClick={accept}
              className="text-xs font-mono uppercase tracking-wider px-3 h-9 ink-border bg-ink text-paper dark:bg-paper dark:text-ink hover:shadow-brut-lime hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
