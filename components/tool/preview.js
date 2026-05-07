'use client';

import { useEffect, useRef, useState } from 'react';
import { useImageStore } from '@/store/image-store';
import { buildFilterCSS, formatBytes } from '@/utils/image';

function computeCropRect(crop, naturalRatio) {
  if (!crop) return null;
  if (crop.ratio === 'free') return crop.rect || null;
  const [a, b] = crop.ratio.split(':').map(Number);
  if (!a || !b) return null;
  const target = a / b;
  if (naturalRatio > target) {
    const w = target / naturalRatio;
    return { x: (1 - w) / 2, y: 0, w, h: 1 };
  }
  const h = naturalRatio / target;
  return { x: 0, y: (1 - h) / 2, w: 1, h };
}

function rectToClipPath(r) {
  if (!r) return 'none';
  const top = r.y * 100;
  const left = r.x * 100;
  const right = (1 - r.x - r.w) * 100;
  const bottom = (1 - r.y - r.h) * 100;
  return `inset(${top}% ${right}% ${bottom}% ${left}%)`;
}

function watermarkPos(pos, pad) {
  switch (pos) {
    case 'tl': return { top: pad, left: pad };
    case 'tr': return { top: pad, right: pad };
    case 'bl': return { bottom: pad, left: pad };
    case 'br': return { bottom: pad, right: pad };
    case 'center': return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    default: return { bottom: pad, right: pad };
  }
}

export function Preview() {
  const items = useImageStore((s) => s.items);
  const selectedId = useImageStore((s) => s.selectedId);
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  const item = items.find((it) => it.id === selectedId);

  const imgRef = useRef(null);
  const dragRef = useRef(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [naturalRatio, setNaturalRatio] = useState(null);
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });
  const [drawing, setDrawing] = useState(null);
  const [pendingRect, setPendingRect] = useState(null);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setPendingRect(null);
    setDrawing(null);
  }, [selectedId]);

  const isFree = settings.crop.ratio === 'free';
  const hasFreeRect = isFree && settings.crop.rect;
  const drawMode = isFree && !hasFreeRect;

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Enter' && pendingRect && isFree) {
        const img = imgRef.current;
        if (!img) return;
        const r = img.getBoundingClientRect();
        const rect = {
          x: pendingRect.x / r.width,
          y: pendingRect.y / r.height,
          w: pendingRect.w / r.width,
          h: pendingRect.h / r.height,
        };
        setSettings({ crop: { ratio: 'free', rect } });
        setPendingRect(null);
      } else if (e.key === 'Escape') {
        if (pendingRect) setPendingRect(null);
        else if (hasFreeRect) setSettings({ crop: { ratio: 'free', rect: null } });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pendingRect, isFree, hasFreeRect, setSettings]);

  if (!item) {
    return (
      <div className="h-full grid place-items-center text-center p-8 dot-paper">
        <div>
          <div className="mx-auto h-14 w-14 grid place-items-center ink-border bg-paper dark:bg-ink-900 mb-4">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 16l5-5 4 4 3-3 6 6" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="serif-italic text-lg">No specimen selected.</p>
          <p className="text-xs text-ink-500 dark:text-ink-300 mt-1 font-mono uppercase tracking-wider">
            Drop or import an image
          </p>
        </div>
      </div>
    );
  }

  const onImgLoad = () => {
    const img = imgRef.current;
    if (!img) return;
    setNaturalRatio(img.naturalWidth / img.naturalHeight);
    setImgSize({ w: img.offsetWidth, h: img.offsetHeight });
  };

  const onMouseDown = (e) => {
    if (drawMode && zoom === 1) {
      const img = imgRef.current;
      if (!img) return;
      const rect = img.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      setDrawing({ startX: x, startY: y, x, y, w: 0, h: 0 });
      setPendingRect(null);
      e.preventDefault();
      return;
    }
    if (zoom > 1) {
      dragRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    }
  };

  const onMouseMove = (e) => {
    if (drawing) {
      const img = imgRef.current;
      if (!img) return;
      const rect = img.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      setDrawing({
        startX: drawing.startX,
        startY: drawing.startY,
        x: Math.min(drawing.startX, x),
        y: Math.min(drawing.startY, y),
        w: Math.abs(x - drawing.startX),
        h: Math.abs(y - drawing.startY),
      });
      return;
    }
    if (!dragRef.current) return;
    setPan({ x: e.clientX - dragRef.current.x, y: e.clientY - dragRef.current.y });
  };

  const onMouseUp = () => {
    if (drawing) {
      if (drawing.w > 6 && drawing.h > 6) setPendingRect(drawing);
      setDrawing(null);
      return;
    }
    dragRef.current = null;
  };

  const filter = buildFilterCSS(settings.adjustments);
  const cropRect = naturalRatio ? computeCropRect(settings.crop, naturalRatio) : null;
  const showClip = !drawing && !pendingRect && cropRect && !drawMode;
  const clipPath = showClip ? rectToClipPath(cropRect) : 'none';
  const wm = settings.watermark;
  const wmRect = showClip ? cropRect : { x: 0, y: 0, w: 1, h: 1 };
  const processedSize = item.processed?.blob?.size;

  const cursor = drawMode ? 'crosshair' : zoom > 1 ? 'grab' : 'default';

  return (
    <div className="flex flex-col h-full">
      <div className="ink-border-b flex items-center justify-between px-3 h-10 shrink-0 bg-paper dark:bg-ink">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-bold truncate">{item.name}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-300">
            {formatBytes(item.size)}
          </span>
          {processedSize ? (
            <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-lime text-ink">
              → {formatBytes(processedSize)} · −{Math.round((1 - processedSize / item.size) * 100)}%
            </span>
          ) : null}
        </div>
        <div className="flex items-center">
          {hasFreeRect && (
            <button
              onClick={() => setSettings({ crop: { ratio: 'free', rect: null } })}
              className="font-mono text-[10px] uppercase px-2 mr-2 hover:bg-coral hover:text-ink cursor-pointer transition-colors"
            >
              Reset crop
            </button>
          )}
          <ZoomBtn onClick={() => setZoom((z) => Math.max(0.25, +(z - 0.25).toFixed(2)))}>−</ZoomBtn>
          <span className="font-mono text-[11px] tabular-nums w-12 text-center">{Math.round(zoom * 100)}%</span>
          <ZoomBtn onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))}>+</ZoomBtn>
          <ZoomBtn onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>⤢</ZoomBtn>
        </div>
      </div>

      <div
        className="relative flex-1 overflow-hidden checker"
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        style={{ cursor }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center p-6"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center',
            transition: dragRef.current || drawing ? 'none' : 'transform 200ms ease-out',
          }}
        >
          <div className="relative">
            <img
              ref={imgRef}
              src={item.url}
              alt={item.name}
              draggable={false}
              onLoad={onImgLoad}
              className="block max-h-[68vh] max-w-full select-none"
              style={{ filter, clipPath, transition: 'clip-path 150ms ease-out' }}
            />

            {wm.enabled && wm.text && imgSize.w > 0 && (
              <WatermarkOverlay
                wm={wm}
                rect={wmRect}
                imgSize={imgSize}
                imgRef={imgRef}
                setSettings={setSettings}
              />
            )}

            {(drawing || pendingRect) && imgSize.w > 0 && (
              <DrawOverlay
                rect={drawing || pendingRect}
                pending={!drawing && !!pendingRect}
                imgSize={imgSize}
              />
            )}
          </div>
        </div>

        {drawMode && !drawing && !pendingRect && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 stamp bg-paper dark:bg-ink-900">
            ✎ Drag on image to draw crop
          </div>
        )}
        {pendingRect && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 stamp bg-lime text-ink">
            <kbd className="ink-border bg-paper px-1">Enter</kbd>
            <span className="ml-1">crop</span>
            <span className="mx-2 opacity-50">·</span>
            <kbd className="ink-border bg-paper px-1">Esc</kbd>
            <span className="ml-1">cancel</span>
          </div>
        )}
        {hasFreeRect && !pendingRect && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 stamp bg-paper dark:bg-ink-900">
            Cropped {Math.round(settings.crop.rect.w * 100)}% × {Math.round(settings.crop.rect.h * 100)}% — Esc to reset
          </div>
        )}
      </div>
    </div>
  );
}

function WatermarkOverlay({ wm, rect, imgSize, imgRef, setSettings }) {
  const [dragging, setDragging] = useState(false);
  const [dragPos, setDragPos] = useState(null);
  const pendingRef = useRef(null);
  const rafRef = useRef(null);
  const movedRef = useRef(false);

  const visW = rect.w * imgSize.w;
  const visH = rect.h * imgSize.h;
  const fontSize = Math.max(10, Math.round(Math.min(visW, visH) * 0.04));
  const pad = fontSize * 0.6;
  const isCustom = wm.position && typeof wm.position === 'object';

  useEffect(() => {
    if (!dragging) return;

    const onMove = (e) => {
      const img = imgRef.current;
      if (!img) return;
      const r = img.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      pendingRef.current = {
        x: Math.max(0, Math.min(1, (px - rect.x) / rect.w)),
        y: Math.max(0, Math.min(1, (py - rect.y) / rect.h)),
      };
      if (!movedRef.current) {
        useImageStore.getState().pushHistory();
        movedRef.current = true;
      }
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          if (pendingRef.current) setDragPos(pendingRef.current);
        });
      }
    };

    const onUp = () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      const final = pendingRef.current;
      if (final && movedRef.current) {
        setSettings(
          { watermark: { ...wm, position: final } },
          { noHistory: true },
        );
      }
      setDragging(false);
      setDragPos(null);
      pendingRef.current = null;
      movedRef.current = false;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [dragging, wm, rect, imgRef, setSettings]);

  const onMouseDown = (e) => {
    e.stopPropagation();
    e.preventDefault();
    pendingRef.current = isCustom ? { ...wm.position } : null;
    movedRef.current = false;
    setDragging(true);
  };

  const livePos = dragging && dragPos ? dragPos : isCustom ? wm.position : null;
  const styles = livePos
    ? {
        left: `${livePos.x * 100}%`,
        top: `${livePos.y * 100}%`,
        transform: 'translate(-50%, -50%)',
      }
    : watermarkPos(wm.position, pad);

  return (
    <div
      className="pointer-events-none absolute"
      style={{
        top: `${rect.y * 100}%`,
        left: `${rect.x * 100}%`,
        width: `${rect.w * 100}%`,
        height: `${rect.h * 100}%`,
      }}
    >
      <span
        onMouseDown={onMouseDown}
        className={`absolute font-sans font-semibold whitespace-nowrap select-none hover:[outline-color:#CCFF33] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          ...styles,
          fontSize,
          color: '#ffffff',
          textShadow: '0 1px 4px rgba(0,0,0,0.55)',
          opacity: wm.opacity,
          padding: `${Math.max(2, fontSize * 0.15)}px ${Math.max(4, fontSize * 0.3)}px`,
          pointerEvents: 'auto',
          outline: '1.5px dashed transparent',
          outlineColor: dragging ? '#CCFF33' : 'transparent',
          outlineOffset: 2,
          transition: 'outline-color 120ms',
          willChange: 'left, top',
        }}
        title="Drag to reposition"
      >
        {wm.text}
      </span>
    </div>
  );
}

function DrawOverlay({ rect, pending, imgSize }) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'rgba(14,14,12,0.55)',
          clipPath: `polygon(
            0 0, 100% 0, 100% 100%, 0 100%, 0 0,
            ${rect.x}px ${rect.y}px,
            ${rect.x}px ${rect.y + rect.h}px,
            ${rect.x + rect.w}px ${rect.y + rect.h}px,
            ${rect.x + rect.w}px ${rect.y}px,
            ${rect.x}px ${rect.y}px
          )`,
        }}
      />
      <div
        className={`pointer-events-none absolute ${pending ? 'border-2 border-lime' : 'border-2 border-dashed border-paper'}`}
        style={{
          left: rect.x,
          top: rect.y,
          width: rect.w,
          height: rect.h,
        }}
      >
        <span className="absolute -top-6 left-0 stamp bg-lime text-ink whitespace-nowrap">
          {Math.round((rect.w / imgSize.w) * 100)}% × {Math.round((rect.h / imgSize.h) * 100)}%
        </span>
      </div>
    </>
  );
}

function ZoomBtn({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="h-7 w-8 grid place-items-center hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink cursor-pointer font-mono text-sm transition-colors"
    >
      {children}
    </button>
  );
}
