'use client';

import type {ReactNode} from 'react';
import {useRef} from 'react';
import {motion} from 'motion/react';
import {parallaxOverscan, useParallax} from '@/lib/hooks/useParallax';

// Parallax image frame. The outer box owns the aspect-ratio + rounding +
// overflow-hidden (via className); the inner layer is oversized top and bottom
// by just enough for `speed` (parallaxOverscan) so the vertical travel never
// reveals an edge while keeping as much of the image visible as possible.
// Children should fill it (h-full w-full object-cover).
export default function Parallax({
  speed = 0.08,
  className = '',
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const y = useParallax(ref, speed);
  const edge = `-${parallaxOverscan(speed) * 100}%`;
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{y, top: edge, bottom: edge}} className="absolute inset-x-0">
        {children}
      </motion.div>
    </div>
  );
}
