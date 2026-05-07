'use client';

import { FORMAT_EXT } from './image';

export function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildFilename(originalName, type, pattern, index) {
  const ext = FORMAT_EXT[type] || 'png';
  const base = (originalName || 'image').replace(/\.[^/.]+$/, '');
  if (!pattern) return `${base}.${ext}`;
  return `${pattern
    .replace(/\{name\}/g, base)
    .replace(/\{n\}/g, String(index + 1).padStart(3, '0'))
    .replace(/\{ext\}/g, ext)}.${ext}`;
}

export async function downloadAsZip(items, settings, pattern) {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const folder = zip.folder('pixellab');
  items.forEach((it, i) => {
    if (!it.processed?.blob) return;
    const name = buildFilename(it.name, settings.format, pattern, i);
    folder.file(name, it.processed.blob);
  });
  const blob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(blob, `pixellab-${Date.now()}.zip`);
}

export async function copyToClipboard(blob) {
  if (!navigator.clipboard?.write) throw new Error('Clipboard not supported');
  const item = new ClipboardItem({ [blob.type]: blob });
  await navigator.clipboard.write([item]);
}
