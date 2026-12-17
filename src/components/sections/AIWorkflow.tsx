import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { aiWorkflow } from '../../data/portfolio';
import { Reveal, SplitWords } from '../ui/Reveal';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const { nodes } = aiWorkflow;
const HUB = { x: 175, y: 300 };

// Place nodes on an elliptical arc fanning out from the hub (viewBox 1000×600).
const pos = nodes.map((_, i) => {
  const a = ((-66 + i * (132 / (nodes.length - 1))) * Math.PI) / 180;
  return { x: Math.round(HUB.x + 600 * Math.cos(a)), y: Math.round(HUB.y + 252 * Math.sin(a)) };
});

const pathTo = (p: { x: number; y: number }) => `M ${HUB.x + 106} ${HUB.y} C ${HUB.x + 260} ${HUB.y}, ${p.x - 190} ${p.y}, ${p.x - 8} ${p.y}`;

export function AIWorkflow() {
  const [i, setI] = useState(0);
  const wide = useMediaQuery('(min-width: 860px)');
  const reduce = useReducedMotion();
  const n = nodes[i];

  return (
    <section id="ai" className="section aiw" tabIndex={-1} aria-labelledby="ai-title">
      <header className="section__head ai__head">
        <Reveal><p className="eyebrow">{aiWorkflow.eyebrow}</p></Reveal>
        <h2 id="ai-title" className="display"><SplitWords text={aiWorkflow.title} wordClass={(w) => (w.startsWith('Design') || w.startsWith('thinking') ? 'is-accent' : undefined)} /></h2>
        <Reveal delay={0.1}><p className="lede">{aiWorkflow.intro}</p></Reveal>
        <Reveal delay={0.15}><ul className="ai__principles">{aiWorkflow.principles.map((p) => <li key={p} className="pill pill--outline">{p}</li>)}</ul></Reveal>
      </header>

      {wide ? (
        <Reveal>
          <div className="graph" role="group" aria-label="Interactive map of how AI supports each stage of the workflow">
            <svg viewBox="0 0 1000 600" className="graph__svg" aria-hidden="true">
              {pos.map((p, k) => (
                <g key={k} className={k === i ? 'on' : ''}>
                  <path d={pathTo(p)} className="graph__path" id={`gp-${k}`} />
                  {k === i && !reduce && (
                    <circle r="4.5" className="graph__pulse">
                      <animateMotion dur="2.6s" repeatCount="indefinite" path={pathTo(p)} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
                    </circle>
                  )}
                  {/* return path: output flows back to human review */}
                  <path d={`M ${p.x - 8} ${p.y + 9} C ${p.x - 160} ${p.y + 40}, ${HUB.x + 200} ${HUB.y + 110}, ${HUB.x + 70} ${HUB.y + 72}`} className="graph__return" />
                </g>
              ))}
            </svg>

            <div className="graph__hub" style={{ left: `${HUB.x / 10}%`, top: `${HUB.y / 6}%` }}>
              <span className="graph__orbit" aria-hidden="true" />
              <span className="graph__orbit graph__orbit--2" aria-hidden="true" />
              <div><strong>{aiWorkflow.hub.label}</strong><small>{aiWorkflow.hub.sub}</small></div>
            </div>

            {nodes.map((nd, k) => (
              <button key={nd.id} type="button" className={`graph__node ${k === i ? 'is-on' : ''}`} style={{ left: `${pos[k].x / 10}%`, top: `${pos[k].y / 6}%` }}
                onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => setI(k)} aria-pressed={k === i}>
                <i aria-hidden="true" />
                <span>{nd.label}</span>
              </button>
            ))}
          </div>

          <div className="duo" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={n.id} className="duo__grid" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <h3 className="duo__title">{n.label}</h3>
                <div className="duo__col duo__col--ai"><span className="pill pill--solid">AI does</span><p>{n.ai}</p></div>
                <div className="duo__col"><span className="pill pill--outline">I decide</span><p>{n.human}</p></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      ) : (
        <ul className="ai__list">
          <li className="ai__hubm"><strong>{aiWorkflow.hub.label}</strong><small>{aiWorkflow.hub.sub}</small></li>
          {nodes.map((nd, k) => (
            <li key={nd.id} className={k === i ? 'is-on' : ''}>
              <button type="button" aria-expanded={k === i} onClick={() => setI(k)}>
                <span>{String(k + 1).padStart(2, '0')}</span>{nd.label}
              </button>
              <div className="ai__listBody"><div>
                <p><span className="pill pill--solid">AI does</span>{nd.ai}</p>
                <p><span className="pill pill--outline">I decide</span>{nd.human}</p>
              </div></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
