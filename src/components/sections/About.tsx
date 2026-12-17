import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Plus } from 'lucide-react';
import { about, identity } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, Math.min(1, start + 1.6 / n)], [0.16, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** Statement whose words light up as you scroll — reading pace becomes the animation. */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p className="about__statement" ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />)}
      </span>
    </p>
  );
}

export function About() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="about" className="section about" tabIndex={-1} aria-labelledby="about-title">
      <header className="section__head">
        <Reveal><p className="eyebrow">{about.eyebrow}</p></Reveal>
        <h2 id="about-title" className="sr-only">About and design philosophy</h2>
      </header>

      <div className="about__grid">
        <div className="about__left">
          <ScrollStatement text={about.statement} />
        </div>

        <div className="about__right">
          <Reveal className="about__portrait">
            {about.portrait.src ? (
              <img src={about.portrait.src} alt={about.portrait.alt} loading="lazy" />
            ) : (
              <div className="portrait" role="img" aria-label={about.portrait.caption}>
                <span className="portrait__glow" />
                <span className="portrait__rings" aria-hidden="true"><i /><i /><i /></span>
                <b>{identity.initials}</b>
                <small>{about.portrait.caption}</small>
              </div>
            )}
          </Reveal>

          <div className="about__intro">
            {about.intro.map((p, i) => <Reveal key={i} delay={i * 0.1}><p>{p}</p></Reveal>)}
          </div>
        </div>
      </div>

      <div className="lenses">
        <Reveal><h3 className="lenses__title">{about.lensesTitle}</h3></Reveal>
        <ul>
          {about.lenses.map((l, i) => {
            const isOpen = open === i;
            return (
              <li key={l.label} className={isOpen ? 'is-open' : ''} onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setOpen(i)}>
                <button type="button" aria-expanded={isOpen} aria-controls={`lens-${i}`} onClick={() => setOpen(isOpen ? null : i)} onFocus={() => setOpen(i)}>
                  <span className="lenses__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="lenses__label">{l.label}</span>
                  <span className="lenses__icon" aria-hidden="true"><Plus size={20} strokeWidth={1.5} /></span>
                </button>
                <div className="lenses__body" id={`lens-${i}`} role="region" aria-label={l.label}>
                  <p>{l.line}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
