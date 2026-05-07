'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useImageStore } from '@/store/image-store';
import { Slider } from '@/components/ui/slider';
import { FORMAT_LABEL } from '@/utils/image';

const TABS = [
  { id: 'compress', label: 'Compress', code: 'CMP' },
  { id: 'convert', label: 'Convert', code: 'CNV' },
  { id: 'crop', label: 'Crop', code: 'CRP' },
  { id: 'filters', label: 'Adjust', code: 'ADJ' },
  { id: 'watermark', label: 'Mark', code: 'MRK' },
  { id: 'ai', label: 'AI', code: 'AI' },
];

const FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const RATIOS = [
  { id: 'free', label: 'Free' },
  { id: '1:1', label: '1:1' },
  { id: '4:5', label: '4:5' },
  { id: '16:9', label: '16:9' },
  { id: '9:16', label: '9:16' },
  { id: '3:2', label: '3:2' },
];
const PRESETS = [
  { id: 1, name: 'Vivid', adj: { saturate: 130, contrast: 110, brightness: 105 } },
  { id: 2, name: 'Mono', adj: { grayscale: 100, contrast: 110 } },
  { id: 3, name: 'Vintage', adj: { sepia: 60, contrast: 90, saturate: 80 } },
  { id: 4, name: 'Cool', adj: { temperature: 30, saturate: 110 } },
  { id: 5, name: 'Warm', adj: { temperature: -30, saturate: 110 } },
];

export function Controls() {
  const [tab, setTab] = useState('compress');
  return (
    <div className="flex flex-col h-full">
      <header className="ink-border-b px-3 h-10 flex items-center justify-between shrink-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-500 dark:text-ink-300">
          Inspector / 04
        </p>
        <span className="stamp bg-lime text-ink">{TABS.find((t) => t.id === tab)?.code}</span>
      </header>

      <nav className="ink-border-b grid grid-cols-3 shrink-0">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative h-11 ink-border-r last:border-r-0 [&:nth-child(3n)]:border-r-0 ink-border-b last:[&:nth-last-child(-n+3)]:border-b-0 cursor-pointer transition-colors text-xs font-medium ${
                active ? 'bg-ink text-paper dark:bg-paper dark:text-ink' : 'hover:bg-paper-100 dark:hover:bg-ink-800'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {tab === 'compress' && <CompressTab />}
            {tab === 'convert' && <ConvertTab />}
            {tab === 'crop' && <CropTab />}
            {tab === 'filters' && <FiltersTab />}
            {tab === 'watermark' && <WatermarkTab />}
            {tab === 'ai' && <AITab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Section({ title, n, children }) {
  return (
    <section className="mb-7 last:mb-0">
      <header className="flex items-baseline justify-between mb-3">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
          {title}
        </h4>
        {n && <span className="font-mono text-[10px] text-ink-500 dark:text-ink-300">{n}</span>}
      </header>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function CompressTab() {
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  const [mode, setMode] = useState(settings.targetKB ? 'target' : 'quality');

  return (
    <>
      <Section title="Mode" n="01">
        <div className="grid grid-cols-2 gap-px ink-border bg-ink dark:bg-paper">
          <ToggleBtn active={mode === 'quality'} onClick={() => { setMode('quality'); setSettings({ targetKB: null }); }}>
            Quality
          </ToggleBtn>
          <ToggleBtn active={mode === 'target'} onClick={() => { setMode('target'); setSettings({ targetKB: 200 }); }}>
            Target size
          </ToggleBtn>
        </div>
      </Section>

      {mode === 'quality' ? (
        <Section title="Quality" n="02">
          <Slider label="Quality" value={settings.quality} onChange={(quality) => setSettings({ quality })} min={10} max={100} suffix="%" />
          <Checkbox checked={settings.lossless} onChange={(v) => setSettings({ lossless: v })}>
            Lossless (PNG / WebP only)
          </Checkbox>
        </Section>
      ) : (
        <Section title="Target file size" n="02">
          <Slider
            label="Target"
            value={settings.targetKB || 200}
            onChange={(targetKB) => setSettings({ targetKB })}
            min={20}
            max={2000}
            step={10}
            suffix=" KB"
            help="Binary search for the best quality."
          />
        </Section>
      )}

      <Section title="Resize" n="03">
        <div className="grid grid-cols-3 gap-px ink-border bg-ink dark:bg-paper">
          {[
            { id: 'none', label: 'Original' },
            { id: 'width', label: 'Width' },
            { id: 'fit', label: 'Fit' },
          ].map((m) => (
            <ToggleBtn
              key={m.id}
              active={settings.resize.mode === m.id}
              onClick={() => setSettings({ resize: { ...settings.resize, mode: m.id } })}
            >
              {m.label}
            </ToggleBtn>
          ))}
        </div>
        {settings.resize.mode !== 'none' && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <NumberInput
              placeholder="W"
              value={settings.resize.width || ''}
              onChange={(v) => setSettings({ resize: { ...settings.resize, width: v ? Number(v) : null } })}
            />
            <NumberInput
              placeholder="H"
              value={settings.resize.height || ''}
              onChange={(v) => setSettings({ resize: { ...settings.resize, height: v ? Number(v) : null } })}
            />
          </div>
        )}
      </Section>
    </>
  );
}

function ConvertTab() {
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  return (
    <>
      <Section title="Output format" n="01">
        <div className="grid grid-cols-2 gap-px ink-border bg-ink dark:bg-paper">
          {FORMATS.map((f) => (
            <ToggleBtn key={f} active={settings.format === f} onClick={() => setSettings({ format: f })}>
              {FORMAT_LABEL[f]}
            </ToggleBtn>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-300 mt-3">
          AVIF — smallest. WebP — most compatible. JPEG — universal. PNG — lossless.
        </p>
      </Section>
      <Section title="Notice" n="02">
        <div className="ink-border bg-coral/10 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider mb-1">Roadmap</p>
          <p className="text-[12px] leading-relaxed">
            ICO and TIFF output coming. HEIC import via heic2any is on deck.
          </p>
        </div>
      </Section>
    </>
  );
}

function CropTab() {
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  const isFree = settings.crop.ratio === 'free';
  return (
    <>
      <Section title="Aspect ratio" n="01">
        <div className="grid grid-cols-3 gap-px ink-border bg-ink dark:bg-paper">
          {RATIOS.map((r) => (
            <ToggleBtn
              key={r.id}
              active={settings.crop.ratio === r.id}
              onClick={() => setSettings({ crop: { ratio: r.id, rect: r.id === 'free' ? null : undefined } })}
            >
              {r.label}
            </ToggleBtn>
          ))}
        </div>
        {isFree && (
          <div className="ink-border bg-lime/40 p-3 mt-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink mb-1">Free crop</p>
            <p className="text-[12px] leading-relaxed text-ink">
              Drag a rectangle on the preview, then press{' '}
              <kbd className="ink-border bg-paper px-1 font-mono">Enter</kbd> to crop ·{' '}
              <kbd className="ink-border bg-paper px-1 font-mono">Esc</kbd> to reset.
            </p>
          </div>
        )}
        {!isFree && (
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500 dark:text-ink-300">
            Centered crop · live preview applied
          </p>
        )}
      </Section>

      <Section title="Social presets" n="02">
        <div className="grid grid-cols-2 gap-2">
          <SocialPreset label="Instagram" sub="1:1" ratio="1:1" onPick={(r) => setSettings({ crop: { ratio: r } })} />
          <SocialPreset label="Reels" sub="9:16" ratio="9:16" onPick={(r) => setSettings({ crop: { ratio: r } })} />
          <SocialPreset label="YouTube" sub="16:9" ratio="16:9" onPick={(r) => setSettings({ crop: { ratio: r } })} />
          <SocialPreset label="LinkedIn" sub="4:5" ratio="4:5" onPick={(r) => setSettings({ crop: { ratio: r } })} />
        </div>
      </Section>
    </>
  );
}

function SocialPreset({ label, sub, ratio, onPick }) {
  return (
    <button
      onClick={() => onPick(ratio)}
      className="text-left p-3 ink-border bg-paper dark:bg-ink-900 hover:bg-lime hover:text-ink cursor-pointer transition-colors"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">{sub}</p>
      <p className="text-sm font-bold mt-0.5">{label}</p>
    </button>
  );
}

function FiltersTab() {
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  const adj = settings.adjustments;
  const setAdj = (patch) => setSettings({ adjustments: { ...adj, ...patch } });

  return (
    <>
      <Section title="Presets · 1–5" n="01">
        <div className="grid grid-cols-5 gap-px ink-border bg-ink dark:bg-paper">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSettings({ adjustments: { ...adj, ...p.adj } })}
              className="bg-paper dark:bg-ink-900 hover:bg-lime hover:text-ink p-2 cursor-pointer transition-colors text-center"
            >
              <p className="font-mono text-[10px] opacity-60">{p.id}</p>
              <p className="text-[11px] font-bold">{p.name}</p>
            </button>
          ))}
        </div>
      </Section>
      <Section title="Light" n="02">
        <Slider label="Brightness" value={adj.brightness} onChange={(v) => setAdj({ brightness: v })} min={50} max={200} suffix="%" />
        <Slider label="Contrast" value={adj.contrast} onChange={(v) => setAdj({ contrast: v })} min={50} max={200} suffix="%" />
      </Section>
      <Section title="Color" n="03">
        <Slider label="Saturation" value={adj.saturate} onChange={(v) => setAdj({ saturate: v })} min={0} max={200} suffix="%" />
        <Slider label="Temperature" value={adj.temperature} onChange={(v) => setAdj({ temperature: v })} min={-100} max={100} />
        <Slider label="Hue" value={adj.hueRotate} onChange={(v) => setAdj({ hueRotate: v })} min={0} max={360} suffix="°" />
      </Section>
      <Section title="Effects" n="04">
        <Slider label="Blur" value={adj.blur} onChange={(v) => setAdj({ blur: v })} min={0} max={20} suffix="px" />
        <Slider label="Grayscale" value={adj.grayscale} onChange={(v) => setAdj({ grayscale: v })} min={0} max={100} suffix="%" />
        <Slider label="Sepia" value={adj.sepia} onChange={(v) => setAdj({ sepia: v })} min={0} max={100} suffix="%" />
        <Slider label="Invert" value={adj.invert} onChange={(v) => setAdj({ invert: v })} min={0} max={100} suffix="%" />
        <Slider label="Pixelate" value={adj.pixelate} onChange={(v) => setAdj({ pixelate: v })} min={0} max={50} suffix="px" />
      </Section>
      <button
        onClick={() => useImageStore.getState().resetAdjustments()}
        className="w-full h-10 ink-border bg-paper dark:bg-ink-900 hover:bg-coral hover:text-ink cursor-pointer transition-colors font-mono text-xs uppercase tracking-wider"
      >
        Reset adjustments
      </button>
    </>
  );
}

function WatermarkTab() {
  const settings = useImageStore((s) => s.settings);
  const setSettings = useImageStore((s) => s.setSettings);
  const wm = settings.watermark;
  const setWM = (patch) => setSettings({ watermark: { ...wm, ...patch } });
  return (
    <>
      <Section title="Text mark" n="01">
        <Checkbox checked={wm.enabled} onChange={(v) => setWM({ enabled: v })}>
          Enable watermark
        </Checkbox>
        <input
          type="text"
          placeholder="© Your name"
          value={wm.text}
          onChange={(e) => setWM({ text: e.target.value })}
          disabled={!wm.enabled}
          className="w-full h-10 px-3 ink-border bg-paper dark:bg-ink-900 font-mono text-sm focus-ink disabled:opacity-50"
        />
        <Slider label="Opacity" value={Math.round(wm.opacity * 100)} onChange={(v) => setWM({ opacity: v / 100 })} min={10} max={100} suffix="%" />
      </Section>
      <Section title="Position" n="02">
        <div className="grid grid-cols-3 gap-px ink-border bg-ink dark:bg-paper">
          {['tl', null, 'tr', null, 'center', null, 'bl', null, 'br'].map((p, i) => {
            if (!p) return <span key={i} className="bg-paper dark:bg-ink-900" />;
            const isActive = wm.position === p;
            return (
              <button
                key={p}
                onClick={() => setWM({ position: p })}
                disabled={!wm.enabled}
                className={`h-10 cursor-pointer font-mono text-xs uppercase transition-colors disabled:opacity-50 ${
                  isActive
                    ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                    : 'bg-paper dark:bg-ink-900 hover:bg-paper-100 dark:hover:bg-ink-800'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
        {wm.enabled && (
          <div className="ink-border bg-lime/40 p-3 mt-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink mb-1">Drag to reposition</p>
            <p className="text-[12px] leading-relaxed text-ink">
              {typeof wm.position === 'object'
                ? <>Custom position: <span className="font-mono">{Math.round(wm.position.x * 100)}%, {Math.round(wm.position.y * 100)}%</span></>
                : 'Or drag the watermark directly on the preview to place it anywhere.'}
            </p>
            {typeof wm.position === 'object' && (
              <button
                onClick={() => setWM({ position: 'br' })}
                className="mt-2 h-8 px-3 ink-border bg-paper hover:bg-ink hover:text-paper text-ink cursor-pointer transition-colors font-mono text-[11px] uppercase tracking-wider"
              >
                Reset to corner
              </button>
            )}
          </div>
        )}
      </Section>
    </>
  );
}

function AITab() {
  return (
    <>
      <Section title="Background removal" n="01">
        <div className="ink-border bg-lime p-4">
          <p className="text-sm font-bold mb-1 text-ink">Remove backgrounds locally</p>
          <p className="text-[12px] leading-relaxed text-ink mb-3">
            Loads <span className="font-mono">@imgly/background-removal</span> on first use (~80MB) and caches.
          </p>
          <button className="w-full h-10 ink-border bg-ink text-paper hover:bg-paper hover:text-ink cursor-pointer transition-colors font-mono text-xs uppercase tracking-wider">
            Remove background
          </button>
        </div>
      </Section>
      <Section title="Face-aware crop" n="02">
        <div className="ink-border bg-paper dark:bg-ink-900 p-4">
          <p className="text-sm font-bold mb-1">Detect & crop around faces</p>
          <p className="text-[12px] leading-relaxed text-ink-500 dark:text-ink-300 mb-3">
            Loads <span className="font-mono">face-api.js</span> on demand. Coming soon.
          </p>
          <button disabled className="w-full h-10 ink-border bg-paper-100 dark:bg-ink-800 opacity-60 cursor-not-allowed font-mono text-xs uppercase tracking-wider">
            Coming soon
          </button>
        </div>
      </Section>
    </>
  );
}

function ToggleBtn({ active, children, ...props }) {
  return (
    <button
      {...props}
      className={`h-10 cursor-pointer transition-colors text-sm font-medium ${
        active ? 'bg-ink text-paper dark:bg-paper dark:text-ink' : 'bg-paper dark:bg-ink-900 hover:bg-paper-100 dark:hover:bg-ink-800'
      }`}
    >
      {children}
    </button>
  );
}

function NumberInput({ value, onChange, placeholder }) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 px-3 ink-border bg-paper dark:bg-ink-900 font-mono text-sm focus-ink"
    />
  );
}

function Checkbox({ checked, onChange, children }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer text-sm select-none">
      <span
        onClick={() => onChange(!checked)}
        className={`h-5 w-5 ink-border grid place-items-center transition-colors ${
          checked ? 'bg-lime' : 'bg-paper dark:bg-ink-900'
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-ink" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span>{children}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
    </label>
  );
}
