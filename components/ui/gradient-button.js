'use client';

import { motion } from 'framer-motion';
import { forwardRef } from 'react';

export const GradientButton = forwardRef(function Btn(
  { as: Tag = 'button', variant = 'primary', size = 'md', className = '', children, loading, disabled, ...props },
  ref,
) {
  const sizes = {
    sm: 'h-8 px-3 text-[13px]',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-[15px]',
  };
  const variants = {
    primary:
      'bg-lime text-ink ink-border hover:shadow-brut hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0',
    ink:
      'bg-ink text-paper border-1.5 border-ink dark:bg-paper dark:text-ink dark:border-paper hover:shadow-brut-lime hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0',
    coral:
      'bg-coral text-ink ink-border hover:shadow-brut hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0',
    ghost:
      'bg-transparent text-ink dark:text-paper ink-border hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink',
    plain:
      'bg-paper dark:bg-ink-900 text-ink dark:text-paper ink-border hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink',
  };

  const isMotion = Tag === 'button' || Tag === 'a';
  const Component = isMotion ? motion[Tag] : Tag;

  return (
    <Component
      ref={ref}
      whileTap={isMotion && !disabled ? { scale: 0.97 } : undefined}
      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      disabled={disabled || loading}
      className={[
        'relative inline-flex items-center justify-center gap-2 font-sans font-medium',
        'cursor-pointer select-none focus-ink',
        'transition-all duration-150',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        sizes[size],
        variants[variant],
        className,
      ].join(' ')}
      {...props}
    >
      {loading && (
        <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
          <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {children}
    </Component>
  );
});
