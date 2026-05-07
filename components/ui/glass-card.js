'use client';

import { motion } from 'framer-motion';
import { forwardRef } from 'react';

export const GlassCard = forwardRef(function PaperCard(
  { as: Tag = 'div', className = '', tilt = false, children, ...props },
  ref,
) {
  const Component = tilt ? motion.div : Tag;
  const tiltProps = tilt
    ? { whileHover: { y: -3, x: -3, transition: { type: 'spring', stiffness: 320, damping: 22 } } }
    : {};
  return (
    <Component
      ref={ref}
      className={`paper-card ${tilt ? 'transition-shadow hover:shadow-brut' : ''} ${className}`}
      {...tiltProps}
      {...props}
    >
      {children}
    </Component>
  );
});
