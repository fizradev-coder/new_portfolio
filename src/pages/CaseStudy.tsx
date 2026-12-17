import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import { Prototype } from '../components/work/Prototype';
import { ProjectMedia } from '../components/work/ProjectMedia';
import { Gallery } from '../components/work/Gallery';
import { Reveal, SplitWords } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Footer } from '../components/layout/Footer';
import { NotFound } from './NotFound';

const BASE: [string, string][] = [
  ['overview', 'Overview'], ['problem', 'The problem'], ['research', 'Research & discovery'], ['insights', 'User insights'], ['strategy', 'UX strategy'],
  ['flows', 'User flows'], ['decisions', 'Design decisions'], ['video', 'Prototype video'], ['motion', 'Animated states'], ['screens', 'All screens'], ['final', 'Final UI'], ['prototype', 'Prototype'], ['results', 'Results'],
];

export function CaseStudy() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = projects[idx];
  const [active, setActive] = useState<string>('overview');
  const SECTIONS = BASE.filter(([id]) => (id !== 'prototype' || project?.prototype) && (id !== 'video' || project?.video) && (id !== 'motion' || project?.motion));
  const secNum = (id: string) => num(SECTIONS.findIndex(([x]) => x === id));

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — ${project.category} · Case study`;
    const els = SECTIONS.map(([id]) => document.getElementById(`cs-${id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace('cs-', ''))), { rootMargin: '-40% 0px -55% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [project]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!project) return <NotFound />;
  const c = project.case;
  const next = projects[(idx + 1) % projects.length];
  const num = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <main className="case" id="main" tabIndex={-1}>
      <header className="case__hero">
        <Link to="/" className="case__back"><ArrowLeft size={16} /> All work</Link>
        <p className="case__cat"><span className="pill pill--outline">{project.category}</span><span>{project.year}</span><span className="pill pill--solid">Concept project</span></p>
        <h1 className="case__title"><SplitWords text={project.title} onMount delay={0.2} stagger={0.1} /></h1>
        <p className="case__lede">{project.summary}</p>
        <dl className="case__meta">
          {Object.entries(project.meta).map(([k, v]) => (
            <div key={k}><dt>{k === 'role' ? 'Role' : k === 'timeline' ? 'Timeline' : k === 'team' ? 'Team' : 'Platform'}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="case__jump">
          <a className="pill pill--solid" href="#cs-screens" onClick={(e) => { e.preventDefault(); document.getElementById('cs-screens')?.scrollIntoView({ behavior: 'smooth' }); }}>View all {project.screens.length} screens <ArrowDown size={14} /></a>
          {project.prototype && <a className="pill pill--outline" href={project.prototype.embed ? '#cs-prototype' : project.prototype.url} target={project.prototype.embed ? undefined : '_blank'} rel="noreferrer"
            onClick={project.prototype.embed ? (e) => { e.preventDefault(); document.getElementById('cs-prototype')?.scrollIntoView({ behavior: 'smooth' }); } : undefined}>Try the prototype <ArrowUpRight size={14} /></a>}
        </div>
        <div className="case__heroMedia"><ProjectMedia project={project} /></div>
        <Prototype project={project} />
      </header>

      <div className="case__layout">
        <nav className="case__rail" aria-label="Case study sections">
          <ol>
            {SECTIONS.map(([id, label], i) => (
              <li key={id}>
                <a href={`#cs-${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => { e.preventDefault(); document.getElementById(`cs-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                  <span>{num(i)}</span>{label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="case__body">
          <Block id="overview" n={secNum('overview')} title="Project overview"><Reveal><p className="case__big">{c.overview}</p></Reveal></Block>

          <Block id="problem" n={secNum('problem')} title="The problem">
            <Reveal><blockquote className="case__quote">{project.problem}</blockquote></Reveal>
            <Reveal delay={0.1}><p className="case__p">{c.problemDetail}</p></Reveal>
          </Block>

          <Block id="research" n={secNum('research')} title="Research & discovery">
            <ul className="rows">
              {c.research.map((r, i) => (
                <Reveal key={r.method} delay={i * 0.07}><li className="rows__item"><h3>{r.method}</h3><p>{r.detail}</p></li></Reveal>
              ))}
            </ul>
          </Block>

          <Block id="insights" n={secNum('insights')} title="User insights">
            <ul className="insights">
              {c.insights.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.08}><li><span className="insights__n">{String.fromCharCode(65 + i)}</span><h3>{r.title}</h3><p>{r.body}</p></li></Reveal>
              ))}
            </ul>
          </Block>

          <Block id="strategy" n={secNum('strategy')} title="UX strategy">
            <ol className="rows rows--num">
              {c.strategy.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.07}><li className="rows__item"><span aria-hidden="true">{num(i)}</span><div><h3>{r.title}</h3><p>{r.body}</p></div></li></Reveal>
              ))}
            </ol>
          </Block>

          <Block id="flows" n={secNum('flows')} title="User flows">
            <ol className="flow" aria-label="User flow">
              {c.flow.map((s, i) => (
                <Reveal key={s} delay={i * 0.08}><li><span className="flow__dot">{num(i)}</span><span className="flow__label">{s}</span></li></Reveal>
              ))}
            </ol>
          </Block>

          <Block id="decisions" n={secNum('decisions')} title="Design decisions">
            <ul className="rows">
              {c.decisions.map((r, i) => (
                <Reveal key={r.title} delay={i * 0.07}><li className="rows__item"><h3>{r.title}</h3><p>{r.body}</p></li></Reveal>
              ))}
            </ul>
          </Block>

          {project.video && (
            <Block id="video" n={secNum('video')} title="Prototype video">
              <Reveal><div className="vidblock"><video controls playsInline preload="metadata" poster={project.video.poster} src={project.video.src} /></div></Reveal>
              <p className="case__cap">A walkthrough of the app screens.</p>
            </Block>
          )}

          {project.motion && (
            <Block id="motion" n={secNum('motion')} title="Animated states">
              <Reveal>
                <div className="motionblock">
                  <video autoPlay loop muted playsInline preload="metadata" poster={project.motion.poster} src={project.motion.src} aria-label={`${project.title} loading and animated states`} />
                  <p className="case__cap">Real loading and live states recorded from the design: skeletons, login, scanning, voice listening, AI chef thinking and answering, plan generation, hands-free cooking and more.</p>
                </div>
              </Reveal>
            </Block>
          )}

          <Block id="screens" n={secNum('screens')} title="All screens">
            <Reveal><Gallery project={project} /></Reveal>
            <p className="case__cap">All {project.screens.length} screens from the design set. Tap any screen to see it full size.</p>
          </Block>

          <Block id="final" n={secNum('final')} title="Final UI">
            <Reveal><div className="case__shot case__shot--glow"><ProjectMedia project={project} /></div></Reveal>
            <p className="case__cap">{c.finalNote}</p>
          </Block>

          {project.prototype && (
            <Block id="prototype" n={secNum('prototype')} title="Prototype">
              {project.prototype.embed ? (
                <div className={`proto${project.device === 'phone' ? ' proto--phone' : ''}`}>
                  <iframe src={project.prototype.url} title={`${project.title} interactive prototype`} loading="lazy" allowFullScreen />
                </div>
              ) : null}
              <a className="pill pill--solid proto__open" href={project.prototype.url} target="_blank" rel="noreferrer">{project.prototype.label ?? 'Open the interactive prototype'} <ArrowUpRight size={14} /></a>
            </Block>
          )}

          <Block id="results" n={secNum('results')} title="Results & impact">
            <p className="demo-note"><span className="pill pill--solid">Demo data</span>Items marked Demo are intended outcomes for this concept project, not measured results.</p>
            <ul className="metrics">
              {c.results.map((m, i) => (
                <Reveal key={m.label} delay={i * 0.08}>
                  <li><strong>{m.value}</strong><span>{m.label}</span>{m.demo && <em className="pill pill--solid">Demo</em>}</li>
                </Reveal>
              ))}
            </ul>
          </Block>
        </div>
      </div>

      <section className="next" aria-label="Next project">
        <p className="eyebrow">Next project</p>
        <Link to={`/work/${next.slug}`} className="next__link">
          <span>{next.title}</span>
          <small>{next.category}</small>
        </Link>
        <Button section="contact" variant="ghost">Start your project</Button>
      </section>
      <Footer />
    </main>
  );
}

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={`cs-${id}`} className="block" aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`} className="block__title"><span>{n}</span>{title}</h2>
      {children}
    </section>
  );
}
