import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { processData } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';
import { StageArt } from './ProcessVisuals';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const { stages } = processData;

export function Process() {
  const wide = useMediaQuery('(min-width: 960px) and (min-height: 600px)');
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!wide) return;
    setActive(Math.min(stages.length - 1, Math.max(0, Math.floor(v * stages.length * 0.999))));
  });

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / stages.length) * scrollable, behavior: 'smooth' });
  };

  const s = stages[active];

  return (
    <section id="process" className="process" tabIndex={-1} aria-labelledby="process-title">
      <div className="section process__intro">
        <Reveal><p className="eyebrow">{processData.eyebrow}</p></Reveal>
        <h2 id="process-title" className="display"><SplitWords text={processData.title} /></h2>
      </div>

      {wide ? (
        <div className="process__track" ref={ref} style={{ height: `${stages.length * 34 + 46}vh` }}>
          <div className="process__sticky">
            <div className="process__list">
              <div className="process__rail" aria-hidden="true"><motion.i style={{ scaleY: line }} /></div>
              <ol>
                {stages.map((st, i) => (
                  <li key={st.n} className={i === active ? 'is-active' : i < active ? 'is-done' : ''}>
                    <button type="button" onClick={() => jump(i)} aria-current={i === active ? 'step' : undefined}>
                      <span className="process__n">{st.n}</span>
                      <span className="process__name">{st.name}</span>
                    </button>
                    <div className="process__detail" aria-hidden={i !== active}>
                      <div>
                        <p>{st.summary}</p>
                        <ul>{st.points.map((p) => <li key={p}>{p}</li>)}</ul>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="process__stage" aria-live="polite">
              <span className="process__ghost" aria-hidden="true">{s.n}</span>
              <AnimatePresence mode="wait">
                <motion.div key={s.n} className="process__art" initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
                  <StageArt kind={s.visual} />
                </motion.div>
              </AnimatePresence>
              <p className="process__out"><span className="pill pill--outline">Output</span> {s.output}</p>
            </div>
          </div>
        </div>
      ) : (
        <ol className="process__stack">
          {stages.map((st) => (
            <li key={st.n}>
              <Reveal>
                <div className="process__mHead"><span className="process__n">{st.n}</span><h3>{st.name}</h3></div>
                <p>{st.summary}</p>
                <div className="process__art process__art--m"><StageArt kind={st.visual} /></div>
                <ul>{st.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="process__out"><span className="pill pill--outline">Output</span> {st.output}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
