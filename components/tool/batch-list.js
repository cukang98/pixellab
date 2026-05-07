'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useImageStore } from '@/store/image-store';
import { formatBytes } from '@/utils/image';

export function BatchList() {
  const items = useImageStore((s) => s.items);
  const selectedId = useImageStore((s) => s.selectedId);
  const select = useImageStore((s) => s.select);
  const removeItem = useImageStore((s) => s.removeItem);

  if (!items.length) return null;
  const totalSize = items.reduce((a, b) => a + b.size, 0);

  return (
    <aside className="flex flex-col h-full">
      <header className="ink-border-b px-3 h-10 flex items-center justify-between shrink-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300">
          Batch / {String(items.length).padStart(2, '0')}
        </p>
        <p className="font-mono text-[10px] tabular-nums text-ink-500 dark:text-ink-300">
          {formatBytes(totalSize)}
        </p>
      </header>

      <ul className="flex-1 overflow-y-auto scrollbar-thin">
        <AnimatePresence>
          {items.map((it, idx) => {
            const active = selectedId === it.id;
            return (
              <motion.li
                key={it.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <button
                  onClick={() => select(it.id)}
                  className={`group w-full flex gap-2.5 p-2 ink-border-b text-left cursor-pointer transition-colors ${
                    active ? 'bg-lime text-ink' : 'hover:bg-paper-100 dark:hover:bg-ink-800'
                  }`}
                >
                  <div className="relative h-12 w-12 shrink-0 ink-border bg-paper dark:bg-ink-900 overflow-hidden">
                    <img src={it.url} alt={it.name} className="h-full w-full object-cover" />
                    {it.status === 'processing' && (
                      <div className="absolute inset-0 grid place-items-center bg-ink/70">
                        <svg className="h-4 w-4 animate-spin text-paper" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" />
                          <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <p className="font-mono text-[11px] truncate font-bold leading-tight">
                      <span className="opacity-50 mr-1">{String(idx + 1).padStart(2, '0')}</span>
                      {it.name}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                        {formatBytes(it.size)}
                      </span>
                      {it.status === 'done' && (
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          ✓
                        </span>
                      )}
                      {it.status === 'error' && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-coral">
                          err
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    role="button"
                    onClick={(e) => { e.stopPropagation(); removeItem(it.id); }}
                    className="self-start opacity-0 group-hover:opacity-100 transition-opacity h-5 w-5 grid place-items-center hover:bg-coral hover:text-ink cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </aside>
  );
}
