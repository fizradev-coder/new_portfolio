import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { projects } from '../../data/portfolio';
import { Browser, Phone } from '../work/ProjectMedia';

type Item = { src: string; kind: 'phone' | 'desk' };

/** A 360° ring of every project's screens. Drag (or swipe) to spin it; it drifts on its own and keeps momentum. */
export function HeroBundle() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);

  const phones = projects.filter((p) => p.device === 'phone');
  const desks = projects.filter((p) => p.device === 'desktop');
  const items: Item[] = [];
  for (let k = 0; k < 2; k++) {
    phones.forEach((p, i) => {
      items.push({ src: p.screens[k], kind: 'phone' });
      if (i === 1 && desks[0]) items.push({ src: desks[0].screens[k], kind: 'desk' });
    });
  }
  const n = items.length;
  const step = 360 / n;

  useEffect(() => {
    const el = root.current, rg = ring.current;
    if (!el || !rg) return;
    const nodes = Array.from(rg.children) as HTMLElement[];
    let angle = -8, vel = 0, drag = false, lastX = 0, lastT = 0, idleAt = 0, raf = 0, visible = true;
    const auto = reduce ? 0 : 5; // deg / s

    const paint = () => {
      rg.style.transform = `rotateX(-7deg) rotateY(${angle}deg)`;
      nodes.forEach((nd, i) => {
        const a = ((angle + i * step) * Math.PI) / 180;
        const facing = Math.cos(a); // 1 = front
        nd.style.opacity = String(Math.max(0, Math.min(1, facing * 1.35 + 0.28)));
        nd.style.filter = `brightness(${(0.52 + 0.48 * Math.max(0, facing)).toFixed(2)})`;
      });
    };
    let prev = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000); prev = t;
      if (visible) {
        if (!drag) {
          angle += vel * dt;
          vel *= Math.pow(0.04, dt); // friction
          if (Math.abs(vel) < 2 && t > idleAt) angle += auto * dt;
        }
        paint();
      }
      raf = requestAnimationFrame(tick);
    };
    const down = (e: PointerEvent) => { drag = true; vel = 0; lastX = e.clientX; lastT = e.timeStamp; el.setPointerCapture(e.pointerId); el.classList.add('is-drag'); setTouched(true); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lastX, dt = Math.max(1, e.timeStamp - lastT);
      angle += dx * 0.32; vel = (dx * 0.32 / dt) * 1000 * 0.9; lastX = e.clientX; lastT = e.timeStamp;
    };
    const up = () => { drag = false; el.classList.remove('is-drag'); idleAt = performance.now() + 1800; };
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') { vel = 160; setTouched(true); } if (e.key === 'ArrowRight') { vel = -160; setTouched(true); } };
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('keydown', key);
    paint(); raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('keydown', key); };
  }, [reduce, step]);

  return (
    <div className="bundle" ref={root} tabIndex={0} role="group" aria-roledescription="3D carousel" aria-label="Screens from my projects. Drag or use the left and right arrow keys to rotate.">
      <div className="bundle__glow" aria-hidden="true" />
      <div className="bundle__ring" ref={ring}>
        {items.map((it, i) => (
          <div key={i} className={`bundle__it bundle__it--${it.kind}`} style={{ ['--a' as string]: `${i * step}deg` }} aria-hidden="true">
            {it.kind === 'phone' ? <Phone src={it.src} /> : <Browser src={it.src} />}
          </div>
        ))}
      </div>
      <p className={`bundle__hint${touched ? ' is-gone' : ''}`} aria-hidden="true"><span>←</span> Drag to rotate <span>→</span></p>
    </div>
  );
}
