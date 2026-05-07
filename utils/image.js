'use client';

export const FORMAT_LABEL = {
  'image/jpeg': 'JPEG',
  'image/png': 'PNG',
  'image/webp': 'WebP',
  'image/avif': 'AVIF',
  'image/x-icon': 'ICO',
  'image/tiff': 'TIFF',
};

export const FORMAT_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/x-icon': 'ico',
  'image/tiff': 'tiff',
};

export function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function buildFilterCSS(adj) {
  const a = adj || {};
  const tempShift = a.temperature ? `hue-rotate(${a.temperature * -0.3}deg)` : '';
  return [
    `brightness(${a.brightness ?? 100}%)`,
    `contrast(${a.contrast ?? 100}%)`,
    `saturate(${a.saturate ?? 100}%)`,
    `blur(${a.blur ?? 0}px)`,
    `grayscale(${a.grayscale ?? 0}%)`,
    `sepia(${a.sepia ?? 0}%)`,
    `invert(${a.invert ?? 0}%)`,
    a.hueRotate ? `hue-rotate(${a.hueRotate}deg)` : '',
    tempShift,
  ].filter(Boolean).join(' ');
}

export async function renderToCanvas(file, settings) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    let { width, height } = img;
    const resize = settings?.resize;
    if (resize && resize.mode !== 'none') {
      if (resize.mode === 'width' && resize.width) {
        height = Math.round((resize.width / width) * height);
        width = resize.width;
      } else if (resize.mode === 'height' && resize.height) {
        width = Math.round((resize.height / height) * width);
        height = resize.height;
      } else if (resize.mode === 'fit' && (resize.width || resize.height)) {
        const r = Math.min(
          resize.width ? resize.width / width : Infinity,
          resize.height ? resize.height / height : Infinity,
          1,
        );
        width = Math.round(width * r);
        height = Math.round(height * r);
      }
    }

    const crop = settings?.crop;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (crop && crop.ratio === 'free' && crop.rect) {
      const r = crop.rect;
      sx = Math.round(r.x * img.width);
      sy = Math.round(r.y * img.height);
      sw = Math.round(r.w * img.width);
      sh = Math.round(r.h * img.height);
      width = sw;
      height = sh;
    } else if (crop && crop.ratio && crop.ratio !== 'free') {
      const [a, b] = crop.ratio.split(':').map(Number);
      const target = a / b;
      const current = sw / sh;
      if (current > target) {
        const newW = sh * target;
        sx = (sw - newW) / 2;
        sw = newW;
      } else {
        const newH = sw / target;
        sy = (sh - newH) / 2;
        sh = newH;
      }
      width = Math.round(sw);
      height = Math.round(sh);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = buildFilterCSS(settings?.adjustments);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
    ctx.filter = 'none';

    if (settings?.adjustments?.pixelate > 0) {
      applyPixelate(ctx, width, height, settings.adjustments.pixelate);
    }

    const wm = settings?.watermark;
    if (wm?.enabled && wm.text) {
      drawWatermark(ctx, width, height, wm);
    }

    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function applyPixelate(ctx, w, h, size) {
  const block = Math.max(2, Math.round(size));
  const data = ctx.getImageData(0, 0, w, h);
  const out = ctx.createImageData(w, h);
  for (let y = 0; y < h; y += block) {
    for (let x = 0; x < w; x += block) {
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let yy = 0; yy < block && y + yy < h; yy++) {
        for (let xx = 0; xx < block && x + xx < w; xx++) {
          const i = ((y + yy) * w + (x + xx)) * 4;
          r += data.data[i]; g += data.data[i + 1]; b += data.data[i + 2]; a += data.data[i + 3];
          n++;
        }
      }
      r /= n; g /= n; b /= n; a /= n;
      for (let yy = 0; yy < block && y + yy < h; yy++) {
        for (let xx = 0; xx < block && x + xx < w; xx++) {
          const i = ((y + yy) * w + (x + xx)) * 4;
          out.data[i] = r; out.data[i + 1] = g; out.data[i + 2] = b; out.data[i + 3] = a;
        }
      }
    }
  }
  ctx.putImageData(out, 0, 0);
}

function drawWatermark(ctx, w, h, wm) {
  const fontSize = Math.max(14, Math.round(Math.min(w, h) * 0.04));
  ctx.save();
  ctx.globalAlpha = wm.opacity ?? 0.6;
  ctx.font = `600 ${fontSize}px var(--font-geist), system-ui`;
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 6;
  const metrics = ctx.measureText(wm.text);
  const tw = metrics.width;
  const pad = fontSize * 0.6;
  const pos = wm.position || 'br';
  let x, y;
  if (pos && typeof pos === 'object' && pos.x != null && pos.y != null) {
    x = pos.x * w - tw / 2;
    y = pos.y * h + fontSize / 3;
  } else if (pos === 'bl') { x = pad; y = h - pad; }
  else if (pos === 'tl') { x = pad; y = pad + fontSize; }
  else if (pos === 'tr') { x = w - tw - pad; y = pad + fontSize; }
  else if (pos === 'center') { x = (w - tw) / 2; y = h / 2 + fontSize / 3; }
  else { x = w - tw - pad; y = h - pad; }
  ctx.fillText(wm.text, x, y);
  ctx.restore();
}

export function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
}

export async function processImage(file, settings, { signal } = {}) {
  if (signal?.aborted) throw new Error('aborted');
  const canvas = await renderToCanvas(file, settings);
  const type = settings.format || file.type || 'image/png';
  const lossless = settings.lossless && (type === 'image/png' || type === 'image/webp');

  if (settings.targetKB && !lossless) {
    return await findQualityForSize(canvas, type, settings.targetKB);
  }
  const q = lossless ? 1 : (settings.quality ?? 80) / 100;
  const blob = await canvasToBlob(canvas, type, q);
  return { blob, canvas };
}

async function findQualityForSize(canvas, type, targetKB) {
  let lo = 0.3, hi = 0.95, best = null;
  const target = targetKB * 1024;
  for (let i = 0; i < 7; i++) {
    const mid = (lo + hi) / 2;
    const blob = await canvasToBlob(canvas, type, mid);
    if (!blob) break;
    if (blob.size > target) hi = mid; else { lo = mid; best = blob; }
    if (Math.abs(blob.size - target) / target < 0.05) { best = blob; break; }
  }
  if (!best) best = await canvasToBlob(canvas, type, lo);
  return { blob: best, canvas };
}
