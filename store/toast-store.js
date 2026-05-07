'use client';

import { create } from 'zustand';

export const useToastStore = create((set, get) => ({
  toasts: [],
  push: (t) => {
    const id = crypto.randomUUID();
    const toast = { id, kind: 'info', duration: 3500, ...t };
    set((s) => ({ toasts: [...s.toasts, toast] }));
    if (toast.duration > 0) {
      setTimeout(() => get().dismiss(id), toast.duration);
    }
    return id;
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export const toast = {
  success: (title, body) => useToastStore.getState().push({ kind: 'success', title, body }),
  error: (title, body) => useToastStore.getState().push({ kind: 'error', title, body }),
  info: (title, body) => useToastStore.getState().push({ kind: 'info', title, body }),
};
