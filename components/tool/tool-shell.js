'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Logo, Wordmark } from '@/components/ui/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { Uploader } from './uploader';
import { Preview } from './preview';
import { Controls } from './controls';
import { ActionBar } from './action-bar';
import { BatchList } from './batch-list';
import { useImageStore, loadPersistedSettings, persistSettings } from '@/store/image-store';
import { processImage } from '@/utils/image';

export function ToolShell() {
  const items = useImageStore((s) => s.items);
  const selectedId = useImageStore((s) => s.selectedId);
  const settings = useImageStore((s) => s.settings);

  useEffect(() => {
    const stored = loadPersistedSettings();
    if (stored) {
      useImageStore.setState({ settings: { ...useImageStore.getState().settings, ...stored } });
    }
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const meta = e.metaKey || e.ctrlKey;
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (meta && k === 'z' && e.shiftKey) {
        e.preventDefault();
        useImageStore.getState().redo();
      } else if (meta && k === 'z') {
        e.preventDefault();
        useImageStore.getState().undo();
      } else if (meta && k === 'y') {
        e.preventDefault();
        useImageStore.getState().redo();
      } else if (['1', '2', '3', '4', '5'].includes(e.key) && !meta) {
        const presets = [
          { saturate: 130, contrast: 110, brightness: 105 },
          { grayscale: 100, contrast: 110 },
          { sepia: 60, contrast: 90, saturate: 80 },
          { temperature: 30, saturate: 110 },
          { temperature: -30, saturate: 110 },
        ];
        const idx = Number(e.key) - 1;
        const cur = useImageStore.getState().settings.adjustments;
        useImageStore.getState().setSettings({ adjustments: { ...cur, ...presets[idx] } });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const item = useImageStore.getState().items.find((it) => it.id === selectedId);
    if (!item) return;
    let cancelled = false;
    const handle = setTimeout(async () => {
      useImageStore.getState().updateItem(selectedId, { status: 'processing' });
      try {
        const { blob } = await processImage(item.file, settings);
        if (cancelled) return;
        useImageStore.getState().updateItem(selectedId, { status: 'done', processed: { blob } });
        persistSettings(settings);
      } catch (e) {
        if (!cancelled) useImageStore.getState().updateItem(selectedId, { status: 'error', error: e.message });
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
  }, [selectedId, settings]);

  return (
    <div className="h-screen flex flex-col bg-paper dark:bg-ink">
      <header className="ink-border-b shrink-0 bg-paper dark:bg-ink">
        <div className="flex items-center justify-between gap-4 h-12 px-4">
          <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
            <Logo className="h-6 w-6 text-ink dark:text-paper" />
            <Wordmark />
            <span className="hidden sm:inline-flex stamp ml-2">/ editor</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex stamp bg-lime text-ink">
              <span className="h-1.5 w-1.5 bg-ink rounded-full" />
              Local-only
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 min-h-0">
        {items.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_340px] h-full">
            <aside className="hidden lg:flex flex-col ink-border-r bg-paper dark:bg-ink min-h-0">
              <BatchList />
              <div className="ink-border-t p-3 shrink-0">
                <Uploader compact />
              </div>
            </aside>

            <section className="flex flex-col min-h-0 bg-paper dark:bg-ink">
              <Preview />
              <ActionBar />
            </section>

            <aside className="hidden lg:block ink-border bg-paper dark:bg-ink min-h-0 lg:border-r-0 lg:border-t-0 lg:border-b-0">
              <div className="lg:border-l-[1.5px] lg:border-ink dark:lg:border-paper h-full">
                <Controls />
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid lg:grid-cols-12 gap-0 h-full"
    >
      <div className="lg:col-span-7 ink-border-r p-8 sm:p-12 flex flex-col justify-between dot-paper">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300 mb-3">
            Editor / Begin here
          </p>
          <h1 className="font-sans text-5xl sm:text-7xl tracking-tightest leading-[0.95] font-bold mb-3">
            Drop a file<span className="serif-italic font-normal">.</span>
          </h1>
          <p className="text-ink-500 dark:text-ink-300 max-w-md text-base leading-relaxed">
            Your images stay on this device. Drop, paste, or fetch from a URL to begin.
          </p>
        </div>

        <div id="shortcuts" className="mt-10 max-w-md">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] mb-3">Shortcuts</p>
          <div className="grid grid-cols-2 gap-px ink-border bg-ink dark:bg-paper">
            {[
              ['Paste image', '⌘V'],
              ['Undo', '⌘Z'],
              ['Redo', '⌘⇧Z / ⌘Y'],
              ['Crop · commit', 'Enter'],
              ['Crop · cancel', 'Esc'],
              ['Filter presets', '1–5'],
            ].map(([label, key]) => (
              <div key={label} className="bg-paper dark:bg-ink p-3 flex items-center justify-between">
                <span className="text-[12px]">{label}</span>
                <kbd className="ink-border px-1.5 py-0.5 font-mono text-[11px]">{key}</kbd>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 p-6 sm:p-10 flex items-center justify-center">
        <div className="w-full max-w-md">
          <Uploader />
        </div>
      </div>
    </motion.div>
  );
}
