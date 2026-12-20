import {describe, expect, it} from 'vitest';
import {parallaxOverscan, parallaxTravel} from './useParallax';

describe('parallaxOverscan', () => {
  it.each([0.05, 0.06, 0.08])('never reveals an edge at speed %s', (speed) => {
    const p = parallaxTravel(speed) / 100;
    const o = parallaxOverscan(speed);
    // layer is (1+2o)H, max shift p*(1+2o)H must stay within the overscan oH
    expect(p * (1 + 2 * o)).toBeLessThanOrEqual(o);
    expect(o).toBeLessThan(0.15);
  });
});
