import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { testimonialsData } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

const { items } = testimonialsData;

export function Testimonials() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = items[i];

  const onKey = (e: KeyboardEvent) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (i + d + items.length) % items.length;
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section quotes" aria-labelledby="quotes-title">
      <header className="section__head">
        <Reveal><p className="eyebrow" id="quotes-title">{testimonialsData.eyebrow}</p></Reveal>
        <Reveal delay={0.1}><p className="demo-note"><span className="pill pill--solid">Placeholder</span>{testimonialsData.placeholderNote}</p></Reveal>
      </header>

      <div className="quotes__grid">
        <div className="quotes__tabs" role="tablist" aria-label="Testimonials" aria-orientation="vertical" onKeyDown={onKey}>
          {items.map((it, k) => (
            <button key={it.name} ref={(el) => { tabs.current[k] = el; }} role="tab" id={`tab-${k}`} aria-selected={k === i} aria-controls="quote-panel" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)} className={k === i ? 'is-on' : ''}>
              <span>{String(k + 1).padStart(2, '0')}</span>
              <b>{it.name}</b>
              <small>{it.company}</small>
            </button>
          ))}
        </div>

        <div className="quotes__panel" role="tabpanel" id="quote-panel" aria-labelledby={`tab-${i}`}>
          <span className="quotes__mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={reduce ? false : { opacity: 0, x: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: -40, filter: 'blur(8px)' }} transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}>
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}, {t.company}</span>{t.placeholder && <em className="pill pill--solid">Placeholder</em>}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
