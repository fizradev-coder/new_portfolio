import { bring } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';

export function Bring() {
  return (
    <section id="bring" className="section bring" tabIndex={-1} aria-labelledby="bring-title">
      <header className="section__head">
        <Reveal><p className="eyebrow">{bring.eyebrow}</p></Reveal>
        <h2 id="bring-title" className="display"><SplitWords text={bring.title} /></h2>
      </header>
      <ul className="bring__grid">
        {bring.items.map((it, i) => (
          <li key={it.title}><Reveal delay={i * 0.07} className="bring__card"><h3>{it.title}</h3><p>{it.body}</p></Reveal></li>
        ))}
      </ul>
    </section>
  );
}
