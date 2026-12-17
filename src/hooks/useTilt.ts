import { useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import type { PointerEvent } from 'react';
import { useFinePointer } from './useMediaQuery';

/** Cursor-driven 3D tilt. No-ops on touch devices and with reduced motion. */
export function useTilt(max = 8) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const enabled = !reduce && fine;
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 140, damping: 18, mass: 0.5 });
  const rotateX = useSpring(py, { stiffness: 140, damping: 18, mass: 0.5 });
  return {
    style: { rotateX, rotateY, transformPerspective: 1200 },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (!enabled || e.pointerType !== 'mouse') return;
      const r = e.currentTarget.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
      py.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
    },
    onPointerLeave() {
      px.set(0);
      py.set(0);
    },
  };
}
