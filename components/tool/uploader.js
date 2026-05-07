'use client';

import { useDropzone } from 'react-dropzone';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useImageStore } from '@/store/image-store';
import { fetchImageAsFile } from '@/utils/url-import';
import { toast } from '@/store/toast-store';
import { GradientButton } from '@/components/ui/gradient-button';

export function Uploader({ compact = false }) {
  const addItems = useImageStore((s) => s.addItems);
  const items = useImageStore((s) => s.items);
  const [url, setUrl] = useState('');
  const [importing, setImporting] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: (accepted) => {
      if (!accepted.length) return;
      addItems(accepted);
      toast.success(`Loaded ${accepted.length} image${accepted.length > 1 ? 's' : ''}`);
    },
  });

  useEffect(() => {
    const onPaste = (e) => {
      const files = Array.from(e.clipboardData?.files || []).filter((f) => f.type.startsWith('image/'));
      if (files.length) {
        addItems(files);
        toast.success(`Pasted ${files.length} image${files.length > 1 ? 's' : ''}`);
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [addItems]);

  const importFromUrl = async () => {
    if (!url.trim()) return;
    setImporting(true);
    try {
      const file = await fetchImageAsFile(url.trim());
      addItems([file]);
      setUrl('');
      toast.success('Imported from URL');
    } catch (e) {
      toast.error('Import failed', e.message || 'Could not fetch (CORS?)');
    } finally {
      setImporting(false);
    }
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <button
          {...getRootProps()}
          className="inline-flex items-center gap-2 h-9 px-3 ink-border bg-paper dark:bg-ink-900 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink cursor-pointer transition-colors"
        >
          <input {...getInputProps()} />
          <PlusIcon />
          <span className="font-mono text-xs uppercase tracking-wider">Add</span>
        </button>
        <button
          onClick={() => useImageStore.getState().clearAll()}
          className="inline-flex items-center h-9 px-3 ink-border bg-paper dark:bg-ink-900 text-coral hover:bg-coral hover:text-ink cursor-pointer transition-colors font-mono text-xs uppercase tracking-wider"
        >
          Clear
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <motion.div
        {...getRootProps()}
        animate={{
          backgroundColor: isDragActive ? '#CCFF33' : 'transparent',
        }}
        className="relative cursor-pointer ink-border-2 p-12 sm:p-20 text-center transition-colors"
      >
        <input {...getInputProps()} />

        <span className="absolute top-3 left-3 stamp bg-paper dark:bg-ink-900">DROP ZONE</span>
        <span className="absolute top-3 right-3 stamp">ZONE 01/01</span>

        <div className="mx-auto h-14 w-14 ink-border bg-paper dark:bg-ink-900 grid place-items-center mb-5">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 16V4M12 4l-4 4M12 4l4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" strokeLinecap="round" />
          </svg>
        </div>

        <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight">
          {isDragActive ? 'Drop to import' : (
            <>Drop image{' '}<span className="serif-italic font-normal">here.</span></>
          )}
        </h3>
        <p className="mt-3 text-sm text-ink-500 dark:text-ink-300">
          or click to browse · paste with{' '}
          <kbd className="ink-border px-1.5 py-0.5 font-mono text-[11px]">⌘V</kbd>{' '}· drop a folder
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-300">
          png · jpeg · webp · avif · tiff · heic
        </p>
      </motion.div>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-ink dark:bg-paper" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300">
          or fetch from URL
        </span>
        <span className="h-px flex-1 bg-ink dark:bg-paper" />
      </div>

      <div className="flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && importFromUrl()}
          placeholder="https://example.com/image.png"
          className="flex-1 h-11 px-3 ink-border bg-paper dark:bg-ink-900 font-mono text-sm focus-ink"
        />
        <GradientButton onClick={importFromUrl} loading={importing} variant="primary">
          Fetch
        </GradientButton>
      </div>
    </div>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}
