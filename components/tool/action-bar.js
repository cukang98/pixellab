'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useImageStore, persistSettings } from '@/store/image-store';
import { processImage } from '@/utils/image';
import { triggerDownload, downloadAsZip, copyToClipboard, buildFilename } from '@/utils/download';
import { toast } from '@/store/toast-store';
import { GradientButton } from '@/components/ui/gradient-button';

const CONCURRENCY = 3;

export function ActionBar() {
  const items = useImageStore((s) => s.items);
  const selectedId = useImageStore((s) => s.selectedId);
  const settings = useImageStore((s) => s.settings);
  const updateItem = useImageStore((s) => s.updateItem);
  const setProcessing = useImageStore((s) => s.setProcessing);
  const processing = useImageStore((s) => s.processing);
  const progress = useImageStore((s) => s.progress);
  const undo = useImageStore((s) => s.undo);
  const redo = useImageStore((s) => s.redo);

  const [pattern, setPattern] = useState('{name}-pixellab');
  const [busy, setBusy] = useState(null);
  const [confetti, setConfetti] = useState(false);

  const triggerConfetti = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 1100);
  };

  const processFresh = async (item) => {
    updateItem(item.id, { status: 'processing' });
    const { blob } = await processImage(item.file, settings);
    updateItem(item.id, { status: 'done', processed: { blob } });
    return blob;
  };

  const downloadCurrent = async () => {
    const item = items.find((it) => it.id === selectedId) || items[0];
    if (!item) return;
    setBusy('download');
    persistSettings(settings);
    try {
      const blob = await processFresh(item);
      const idx = items.indexOf(item);
      triggerDownload(blob, buildFilename(item.name, settings.format, pattern, idx));
      triggerConfetti();
    } catch (e) {
      toast.error('Download failed', e.message);
    } finally {
      setBusy(null);
    }
  };

  const downloadZip = async () => {
    if (!items.length) return;
    setBusy('zip');
    setProcessing(true, 0);
    persistSettings(settings);
    let done = 0;
    const total = items.length;
    const queue = [...items];

    const worker = async () => {
      while (queue.length) {
        const item = queue.shift();
        if (!item) return;
        try {
          await processFresh(item);
        } catch (e) {
          updateItem(item.id, { status: 'error', error: e.message });
        }
        done++;
        setProcessing(true, Math.round((done / total) * 100));
      }
    };

    try {
      await Promise.all(Array.from({ length: Math.min(CONCURRENCY, total) }, worker));
      const ready = useImageStore.getState().items.filter((it) => it.processed?.blob);
      if (!ready.length) throw new Error('No images to bundle');
      await downloadAsZip(ready, settings, pattern);
      triggerConfetti();
      toast.success('ZIP downloaded', `${ready.length} of ${total} images`);
    } catch (e) {
      toast.error('ZIP failed', e.message);
    } finally {
      setProcessing(false, 100);
      setBusy(null);
    }
  };

  const copy = async () => {
    const item = items.find((it) => it.id === selectedId) || items[0];
    if (!item) return;
    setBusy('copy');
    try {
      const blob = await processFresh(item);
      await copyToClipboard(blob);
      toast.success('Copied to clipboard');
    } catch (e) {
      toast.error('Copy failed', e.message);
    } finally {
      setBusy(null);
    }
  };

  const isBusy = !!busy || processing;

  return (
    <div className="relative ink-border-t bg-paper dark:bg-ink">
      {processing && (
        <motion.div
          className="absolute top-0 left-0 right-0 h-0.5 bg-lime origin-left"
          animate={{ scaleX: progress / 100 }}
        />
      )}

      <div className="flex flex-wrap items-center gap-2 p-3">
        <IconBtn onClick={undo} title="Undo (⌘Z)">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconBtn>
        <IconBtn onClick={redo} title="Redo (⌘⇧Z)">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 14l5-5-5-5M20 9H9a5 5 0 000 10h1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconBtn>

        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="{name}-pixellab"
          className="h-9 px-2 ink-border bg-paper dark:bg-ink-900 font-mono text-xs w-44 sm:w-56 focus-ink"
          title="Pattern: {name}, {n}, {ext}"
        />

        <div className="flex-1" />

        <span className="hidden sm:inline-flex stamp">
          {items.length} item{items.length !== 1 ? 's' : ''}
        </span>

        <GradientButton onClick={copy} variant="ghost" size="sm" loading={busy === 'copy'} disabled={isBusy && busy !== 'copy'}>
          Copy
        </GradientButton>
        <GradientButton onClick={downloadZip} variant="ghost" size="sm" loading={busy === 'zip'} disabled={isBusy && busy !== 'zip'}>
          ZIP
        </GradientButton>
        <GradientButton
          onClick={downloadCurrent}
          variant="primary"
          loading={busy === 'download'}
          disabled={isBusy && busy !== 'download'}
        >
          Download
          <span className="leading-none">↓</span>
        </GradientButton>
      </div>

      {confetti && <Confetti />}
    </div>
  );
}

function IconBtn({ onClick, title, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="h-9 w-9 grid place-items-center ink-border bg-paper dark:bg-ink-900 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink cursor-pointer transition-colors"
    >
      {children}
    </button>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 22 });
  const colors = ['#CCFF33', '#FF5E3A', '#0E0E0C', '#FAF7F2', '#7AC4FF'];
  return (
    <div className="pointer-events-none absolute right-12 bottom-2">
      {pieces.map((_, i) => {
        const c = colors[i % colors.length];
        const x = (Math.random() - 0.5) * 240;
        const y = -80 - Math.random() * 80;
        const r = (Math.random() - 0.5) * 540;
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x, y, opacity: 0, rotate: r }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute h-2 w-3"
            style={{ background: c, border: '1px solid #0E0E0C' }}
          />
        );
      })}
    </div>
  );
}
