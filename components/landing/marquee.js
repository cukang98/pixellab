'use client';

const ITEMS = [
  '— Compress',
  '— Convert',
  '— Crop',
  '— Filter',
  '— Watermark',
  '— Batch rename',
  '— Remove backgrounds',
  '— Stay private',
];

export function Marquee() {
  const seq = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="ink-border-b ink-border-t bg-lime overflow-hidden">
      <div className="flex items-center gap-10 py-3 whitespace-nowrap animate-marquee">
        {seq.map((it, i) => (
          <span
            key={i}
            className="text-ink font-mono text-sm uppercase tracking-[0.2em] flex items-center gap-10"
          >
            {it}
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
