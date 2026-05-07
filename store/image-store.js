'use client';

import { create } from 'zustand';

const MAX_HISTORY = 20;

const defaultAdjustments = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  blur: 0,
  hueRotate: 0,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  pixelate: 0,
  temperature: 0,
};

const defaultSettings = {
  format: 'image/webp',
  quality: 80,
  targetKB: null,
  lossless: false,
  resize: { mode: 'none', width: null, height: null, keepAspect: true },
  crop: { ratio: 'free', rect: null },
  watermark: { enabled: false, text: '', position: 'br', opacity: 0.6 },
  adjustments: { ...defaultAdjustments },
};

export const useImageStore = create((set, get) => ({
  items: [],
  selectedId: null,
  settings: { ...defaultSettings },
  history: [],
  future: [],
  processing: false,
  progress: 0,

  addItems: (files) => {
    const list = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      url: URL.createObjectURL(file),
      processed: null,
      status: 'idle',
      progress: 0,
      error: null,
    }));
    set((s) => ({
      items: [...s.items, ...list],
      selectedId: s.selectedId ?? list[0]?.id ?? null,
    }));
  },

  removeItem: (id) =>
    set((s) => {
      const items = s.items.filter((it) => it.id !== id);
      return {
        items,
        selectedId: s.selectedId === id ? items[0]?.id ?? null : s.selectedId,
      };
    }),

  clearAll: () =>
    set((s) => {
      s.items.forEach((it) => URL.revokeObjectURL(it.url));
      return { items: [], selectedId: null, history: [], future: [] };
    }),

  select: (id) => set({ selectedId: id }),

  updateItem: (id, patch) =>
    set((s) => ({
      items: s.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    })),

  setSettings: (patch, opts = {}) => {
    const prev = get().settings;
    const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
    set((s) => {
      if (opts.noHistory) return { settings: next };
      return {
        settings: next,
        history: [...s.history.slice(-MAX_HISTORY + 1), prev],
        future: [],
      };
    });
  },

  pushHistory: () =>
    set((s) => ({
      history: [...s.history.slice(-MAX_HISTORY + 1), s.settings],
      future: [],
    })),

  resetAdjustments: () =>
    get().setSettings((s) => ({ ...s, adjustments: { ...defaultAdjustments } })),

  undo: () =>
    set((s) => {
      if (!s.history.length) return s;
      const prev = s.history[s.history.length - 1];
      return {
        settings: prev,
        history: s.history.slice(0, -1),
        future: [s.settings, ...s.future].slice(0, MAX_HISTORY),
      };
    }),
  redo: () =>
    set((s) => {
      if (!s.future.length) return s;
      const next = s.future[0];
      return {
        settings: next,
        future: s.future.slice(1),
        history: [...s.history, s.settings].slice(-MAX_HISTORY),
      };
    }),

  setProcessing: (processing, progress = 0) => set({ processing, progress }),
  setProgress: (progress) => set({ progress }),
}));

export const SETTINGS_KEY = 'pixellab.settings.v1';

export function persistSettings(settings) {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {}
}

export function loadPersistedSettings() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
