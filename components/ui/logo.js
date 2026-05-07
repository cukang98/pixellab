export function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-label="PixelLab">
      <rect x="1" y="1" width="30" height="30" rx="2" className="fill-paper dark:fill-ink-900" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="6" width="9" height="9" fill="#CCFF33" stroke="currentColor" strokeWidth="1.5" />
      <rect x="17" y="6" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="17" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="17" y="17" width="9" height="9" fill="#FF5E3A" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Wordmark({ className = '' }) {
  return (
    <span className={`font-sans text-lg font-bold tracking-tight ${className}`}>
      pixel<span className="serif-italic font-normal">/</span>lab
    </span>
  );
}
