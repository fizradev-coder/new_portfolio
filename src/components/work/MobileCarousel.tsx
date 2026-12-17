import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/portfolio';
import { Phone } from './ProjectMedia';
import { Button } from '../ui/Button';
import { useFinePointer } from '../../hooks/useMediaQuery';

const apps = projects.filter((p) => p.device === 'phone');
const START = Math.max(0, apps.findIndex((p) => p.slug === 'mise')); // MISE in the middle

/** Horizontal carousel: the active app sits in the middle with two screens, its neighbours peek in from both sides. */
export function MobileCarousel() {
  const [active, setActive] = useState(START);
  const fine = useFinePointer();
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const [hover, setHover] = useState(false);
  const cx = useMotionValue(0), cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 400, damping: 30 }), sy = useSpring(cy, { stiffness: 400, damping: 30 });
  const go = (i: number) => setActive(Math.max(0, Math.min(apps.length - 1, i)));
  const cur = apps[active];

  useEffect(() => {
    const el = stage.current; if (!el) return;
    let lock = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 14) return;
      e.preventDefault();
      const t = performance.now(); if (t < lock) return; lock = t + 450;
      setActive((a) => Math.max(0, Math.min(apps.length - 1, a + (e.deltaX > 0 ? 1 : -1))));
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  const down = (e: PointerEvent) => { drag.current = { x: e.clientX, moved: false }; };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true;
    if (!fine || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    cx.set(e.clientX - r.left); cy.set(e.clientY - r.top);
  };
  const up = (e: PointerEvent) => {
    const d = drag.current; drag.current = null; if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
  };
  const key = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(active - 1); if (e.key === 'ArrowRight') go(active + 1); };

  return (
    <div className="mc" aria-roledescription="carousel" aria-label="Mobile applications">
      <h3 className="mc__title">Mobile Applications</h3>

      <div className="mc__stage" ref={stage} tabIndex={0} onKeyDown={key} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)}
        onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
        {apps.map((p, i) => {
          const o = i - active;
          const isActive = o === 0;
          const inner = (
            <span className="mc__phones" aria-hidden={!isActive}>
              <Phone src={p.screens[0]} className="mc__a" />
              <Phone src={p.screens[1] ?? p.screens[0]} className="mc__b" />
            </span>
          );
          return (
            <div key={p.slug} className={`mc__slide${isActive ? ' is-active' : ''}`} style={{ ['--o' as string]: o }} aria-hidden={Math.abs(o) > 1 ? true : undefined}>
              {isActive ? (
                <Link to={`/work/${p.slug}`} className="mc__link" aria-label={`View case study: ${p.title}, ${p.category}`} draggable={false}
                  onClick={(e) => { if (drag.current?.moved) e.preventDefault(); }}>{inner}</Link>
              ) : (
                <button type="button" className="mc__link" tabIndex={-1} aria-label={`Show ${p.title}`} onClick={() => go(i)}>{inner}</button>
              )}
            </div>
          );
        })}
        {fine && (
          <motion.span className="feat__cursor" style={{ x: sx, y: sy }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }} transition={{ duration: 0.25 }} aria-hidden="true">
            View case study <ArrowUpRight size={16} />
          </motion.span>
        )}
        <button type="button" className="mc__arrow mc__arrow--l" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous app"><ArrowLeft size={18} /></button>
        <button type="button" className="mc__arrow mc__arrow--r" onClick={() => go(active + 1)} disabled={active === apps.length - 1} aria-label="Next app"><ArrowRight size={18} /></button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cur.slug} className="mc__info" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28 }} aria-live="polite">
          <p className="mc__cat">{cur.title} <span>·</span> {cur.category} <span>·</span> {cur.year}</p>
          <p className="mc__sum">{cur.summary}</p>
          <ul className="tags" aria-label="Tags">{cur.tags.map((t) => <li key={t} className="pill pill--outline">{t}</li>)}</ul>
          <Button to={`/work/${cur.slug}`} variant="ghost">Read case study</Button>
        </motion.div>
      </AnimatePresence>

      <div className="mc__dots" role="tablist" aria-label="Choose app">
        {apps.map((p, i) => (
          <button key={p.slug} type="button" role="tab" aria-selected={i === active} aria-label={p.title} className={i === active ? 'is-on' : ''} onClick={() => go(i)}><span>{p.title}</span></button>
        ))}
      </div>
    </div>
  );
}
