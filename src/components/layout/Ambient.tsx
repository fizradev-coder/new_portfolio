import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Brand "light leak": the warm orange glow from the brand kit, fixed behind the page.
 * It drifts a little toward the cursor, and its source slides with scroll depth.
 * A fine film-grain gives texture so the dark never feels flat.
 */
export function Ambient() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tick = () => {
      x += (tx - x) * 0.04;
      y += (ty - y) * 0.04;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = window.scrollY / max;
      el.style.setProperty('--gx', `${x * 90}px`);
      el.style.setProperty('--gy', `${y * 70 + p * 40}px`);
      el.style.setProperty('--gp', String(p));
      raf = requestAnimationFrame(tick);
    };
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      raf = requestAnimationFrame(tick);
    }
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="ambient" ref={ref} aria-hidden="true">
      <div className="ambient__glow" />
      <div className="ambient__warm" />
      <div className="ambient__grain" />
    </div>
  );
}
