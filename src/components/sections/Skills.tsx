import { useState } from 'react';
import { skills } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';

function Group({ g, index }: { g: (typeof skills.groups)[number]; index: number }) {
  const [a, setA] = useState<number | null>(null);
  return (
    <Reveal delay={0.04}>
      <div className={`sk-row ${a !== null ? 'has-active' : ''}`}>
        <div className="sk-row__label">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <h3>{g.name}</h3>
        </div>
        <div className="sk-row__main">
          <ul onMouseLeave={() => setA(null)}>
            {g.items.map((it, i) => (
              <li key={it.label}>
                <button type="button" className={a === i ? 'is-on' : ''} aria-pressed={a === i}
                  onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onBlur={() => setA(null)} onClick={() => setA(a === i ? null : i)}>
                  {it.label}
                </button>
                {i < g.items.length - 1 && <span className="sk-row__sep" aria-hidden="true">/</span>}
              </li>
            ))}
          </ul>
          <p className="sk-row__note" aria-live="polite">{a !== null ? g.items[a].note : ' '}</p>
        </div>
      </div>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section skills" tabIndex={-1} aria-labelledby="skills-title">
      <header className="section__head">
        <Reveal><p className="eyebrow">{skills.eyebrow}</p></Reveal>
        <h2 id="skills-title" className="display"><SplitWords text={skills.title} /></h2>
        <Reveal delay={0.1}><p className="hint">{skills.hint}</p></Reveal>
      </header>
      <div className="sk-list">
        {skills.groups.map((g, i) => <Group key={g.name} g={g} index={i} />)}
      </div>
    </section>
  );
}
