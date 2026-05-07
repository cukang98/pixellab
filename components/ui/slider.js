'use client';

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, suffix = '', help }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <label className="text-[11px] font-mono uppercase tracking-wider text-ink-500 dark:text-ink-300">
          {label}
        </label>
        <span className="text-[11px] font-mono tabular-nums">
          {value}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-ink w-full cursor-pointer"
      />
      {help && <p className="text-[10px] font-mono text-ink-500 dark:text-ink-300">{help}</p>}
    </div>
  );
}
