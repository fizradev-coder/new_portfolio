import { why } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';
import { Phone } from '../work/ProjectMedia';

/** "Why me" — the argument, with real screens annotated by the reasoning behind them. */
export function WhyMe() {
  const { showcase } = why;
  const [a, b, c] = showcase.screens;
  return (
    <section id="why" className="section why" tabIndex={-1} aria-labelledby="why-title">
      <header className="section__head">
        <Reveal><p className="eyebrow">{why.eyebrow}</p></Reveal>
        <h2 id="why-title" className="display"><SplitWords text={why.title} /></h2>
        <Reveal delay={0.1}><p className="lede">{why.lede}</p></Reveal>
      </header>

      <div className="why__grid">
        <ul className="why__points">
          {why.points.map((p, i) => (
            <li key={p.n}><Reveal delay={i * 0.08}>
              <span className="why__n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal></li>
          ))}
        </ul>

        <Reveal className="why__show" y={40}>
          <div className="whyshow" role="img" aria-label="Three screens from my concept projects, annotated with the reasoning behind them">
            <Phone src={a} className="whyshow__p whyshow__p--l" />
            <Phone src={c} className="whyshow__p whyshow__p--r" />
            <Phone src={b} className="whyshow__p whyshow__p--c" />
            {showcase.pins.map((t, i) => (
              <span key={t} className={`whyshow__pin whyshow__pin--${i + 1}`}><em>{i + 1}</em>{t}</span>
            ))}
          </div>
          <p className="why__note">{showcase.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
