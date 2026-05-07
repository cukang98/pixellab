'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useToastStore } from '@/store/toast-store';

const KIND = {
  success: { bg: 'bg-lime', label: 'OK' },
  error: { bg: 'bg-coral', label: 'ERR' },
  info: { bg: 'bg-paper-100 dark:bg-ink-800', label: 'INFO' },
};

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => {
          const k = KIND[t.kind] || KIND.info;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ x: 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 80, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="paper-card shadow-brut pointer-events-auto overflow-hidden"
            >
              <div className="flex items-stretch">
                <div className={`${k.bg} ink-border-r px-2.5 grid place-items-center`}>
                  <span className="font-mono text-[10px] font-bold tracking-widest text-ink">{k.label}</span>
                </div>
                <div className="flex-1 p-3 pr-3">
                  <p className="text-sm font-semibold leading-snug">{t.title}</p>
                  {t.body && <p className="mt-0.5 text-xs text-ink-500 dark:text-ink-300">{t.body}</p>}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="px-3 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink cursor-pointer transition-colors"
                  aria-label="Dismiss"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              {t.duration > 0 && (
                <motion.div
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0 }}
                  transition={{ duration: t.duration / 1000, ease: 'linear' }}
                  className="h-0.5 origin-left bg-ink dark:bg-paper"
                />
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
