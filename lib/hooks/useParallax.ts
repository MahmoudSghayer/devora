'use client';

import type {RefObject} from 'react';
import {useScroll, useTransform, useReducedMotion} from 'motion/react';

// Travel, in percent of the moving layer's own height, at a given speed
// (~8% at the design's 0.08). Shared by useParallax and parallaxOverscan so
// the travel and the overscan that hides it can't drift apart.
export function parallaxTravel(speed: number) {
  return 8 * (speed / 0.08);
}

// Overscan (fraction of the frame height, each side) the moving layer needs so
// its travel never reveals an edge: the layer is (1+2o)H and shifts by at most
// p*(1+2o)H, so o >= p/(1-2p). Plus a small safety margin.
export function parallaxOverscan(speed: number) {
  const p = parallaxTravel(speed) / 100;
  return p / (1 - 2 * p) + 0.01;
}

// Vertical parallax (RTL-safe). Returns a MotionValue<string> percentage to
// feed a motion element's `y`. The consumer wraps this in an overflow-hidden,
// oversized layer so the travel never reveals an edge (see <Parallax>).
export function useParallax(ref: RefObject<HTMLElement | null>, speed = 0.08) {
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const p = parallaxTravel(speed);
  return useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ['0%', '0%'] : [`${p}%`, `-${p}%`]
  );
}
