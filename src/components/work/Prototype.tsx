import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import type { Project } from '../../data/portfolio';

const label = (src: string) => {
  const n = src.split('/').pop()!.replace(/\.\w+$/, '').split('-').slice(1).join(' ');
  return n.charAt(0).toUpperCase() + n.slice(1);
};

/** Click-through prototype: tap the screen to move through the flow. */
export function Prototype({ project }: { project: Project }) {
  const phone = project.device === 'phone';
  const shots = project.screens;
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const go = useCallback((n: number) => { setDir(n >= i ? 1 : -1); setI(Math.max(0, Math.min(shots.length - 1, n))); }, [i, shots.length]);
  const next = () => (i === shots.length - 1 ? go(0) : go(i + 1));

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } };
    el.addEventListener('keydown', k); return () => el.removeEventListener('keydown', k);
  }, [go, i]);

  const p = project.prototype;
  const slide = reduce ? {} : { initial: { opacity: 0, x: 24 * dir }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 * dir } };

  return (
    <section className={`proto2 ${phone ? 'proto2--phone' : 'proto2--desk'}`} aria-label={`${project.title} interactive prototype`} ref={ref} tabIndex={0}>
      <div className="proto2__head">
        <span className="pill pill--solid">Interactive prototype</span>
        <span className="proto2__hint">{p?.embed ? 'Try it live below' : 'Tap the screen, use the arrows or pick a step'}</span>
      </div>

      <div className="proto2__stage">
        {p?.embed ? (
          <div className={`proto ${phone ? 'proto--phone' : ''}`}><iframe src={p.url} title={`${project.title} prototype`} allowFullScreen /></div>
        ) : (
          <button type="button" className={phone ? 'pf proto2__dev' : 'df proto2__dev'} onClick={next} aria-label={`${label(shots[i])} screen. Tap for the next screen`}>
            {phone ? <><i className="pf__b pf__b--4" aria-hidden="true" /><div className="pf__screen"><AnimatePresence mode="popLayout" initial={false}><motion.img key={i} src={shots[i]} alt="" draggable={false} {...slide} transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }} /></AnimatePresence></div><span className="pf__glass" /></>
              : <><span className="df__bar" aria-hidden="true"><i /><i /><i /><b /></span><div className="df__screen"><AnimatePresence mode="popLayout" initial={false}><motion.img key={i} src={shots[i]} alt="" draggable={false} {...slide} transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }} /></AnimatePresence></div></>}
            <span className="proto2__tap" aria-hidden>{i === shots.length - 1 ? 'Tap to restart' : 'Tap to continue'}</span>
          </button>
        )}

        <div className="proto2__side">
          <p className="proto2__step"><b>{String(i + 1).padStart(2, '0')}</b> / {String(shots.length).padStart(2, '0')} · {label(shots[i])}</p>
          <ol data-lenis-prevent className="proto2__list">
            {shots.map((s, n) => (
              <li key={s}><button type="button" className={n === i ? 'is-on' : ''} onClick={() => go(n)} aria-current={n === i ? 'step' : undefined}><span>{String(n + 1).padStart(2, '0')}</span>{label(s)}</button></li>
            ))}
          </ol>
          <div className="proto2__ctl">
            <button type="button" className="proto2__ib" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous screen"><ArrowLeft size={16} /></button>
            <button type="button" className="proto2__ib" onClick={() => go(i + 1)} disabled={i === shots.length - 1} aria-label="Next screen"><ArrowRight size={16} /></button>
            <button type="button" className="proto2__ib" onClick={() => go(0)} aria-label="Restart"><RotateCcw size={15} /></button>
            {p && <a className="pill pill--outline proto2__open" href={p.url} target="_blank" rel="noreferrer">{p.label ?? 'Open full prototype'} <ArrowUpRight size={14} /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}
