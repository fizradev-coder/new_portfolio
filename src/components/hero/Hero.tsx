import { motion, useReducedMotion } from 'motion/react';
import { hero, socials } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { SocialIcon } from '../ui/SocialIcon';

/** Photo hero: full-bleed image, big role title bottom-left, short pitch bottom-right, four focus areas along the base. */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] as const } });
  return (
    <section id="top" className="hero3" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero3__bg" aria-hidden="true">
        <motion.img src={`${import.meta.env.BASE_URL}${hero.image}`} alt="" decoding="async" fetchPriority="high"
          initial={reduce ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.2, 0.7, 0.2, 1] }} />
        <span className="hero3__shade" />
      </div>

      <ul className="hero2__social" aria-label="Social links">
        {socials.map((s) => (
          <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><SocialIcon name={s.label} /></a></li>
        ))}
      </ul>

      <div className="hero3__main">
        <div className="hero3__left">
          <motion.p className="hero3__hey" {...rise(0.2)}>{hero.eyebrow}</motion.p>
          <motion.h1 id="hero-title" className="hero3__title" {...rise(0.3)}>
            {hero.title.map((l) => <span key={l}>{l}</span>)}
          </motion.h1>
        </div>
        <motion.div className="hero3__right" {...rise(0.5)}>
          <p className="hero3__tag">{hero.tagline}</p>
          <p className="hero3__sup">{hero.support}</p>
          <div className="hero2__ctas">
            <Button section="contact">{hero.primaryCta}</Button>
            <Button section="work" variant="ghost">{hero.secondaryCta}</Button>
          </div>
        </motion.div>
      </div>

      <motion.ol className="hero3__svc" aria-label="What I do" {...rise(0.7)}>
        {hero.services.map((s) => (<li key={s.n}><span>{s.n}</span>{s.label}</li>))}
      </motion.ol>
    </section>
  );
}
