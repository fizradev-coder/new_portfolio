import { useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/portfolio';
import { ProjectMedia } from './ProjectMedia';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { useTilt } from '../../hooks/useTilt';
import { useFinePointer } from '../../hooks/useMediaQuery';

/** One project, one composition. Layout comes from `project.layout`. */
export function ProjectFeature({ project, index }: { project: Project; index: number }) {
  const tilt = useTilt(project.layout === 'stage' ? 5 : 7);
  const fine = useFinePointer();
  const [hover, setHover] = useState(false);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 400, damping: 30 });
  const sy = useSpring(cy, { stiffness: 400, damping: 30 });
  const n = String(index + 1).padStart(2, '0');
  const href = `/work/${project.slug}`;

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    tilt.onPointerMove(e);
    if (!fine || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  };

  return (
    <article className={`feat feat--${project.layout}`} aria-labelledby={`p-${project.slug}`}>
      <Reveal className="feat__head" y={40}>
        <span className="feat__index" aria-hidden="true">{n}</span>
        <h3 className="feat__title" id={`p-${project.slug}`}>
          <Link to={href}>{project.title}</Link>
        </h3>
      </Reveal>

      <Reveal className="feat__mediaWrap" y={60} delay={0.1}>
        <Link
          to={href}
          className="feat__media"
          aria-label={`View case study: ${project.title}, ${project.category}`}
          onPointerMove={onMove}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => {
            setHover(false);
            tilt.onPointerLeave();
          }}
        >
          <motion.div className="feat__tilt" style={tilt.style}>
            <ProjectMedia project={project} />
          </motion.div>
          {fine && (
            <motion.span className="feat__cursor" style={{ x: sx, y: sy }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }} transition={{ duration: 0.25 }} aria-hidden="true">
              View case study <ArrowUpRight size={16} />
            </motion.span>
          )}
        </Link>
      </Reveal>

      <Reveal className="feat__info" delay={0.18}>
        <p className="feat__cat">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </p>
        <p className="feat__summary">{project.summary}</p>

        <dl className="feat__more">
          <div><dt>The problem</dt><dd>{project.problem}</dd></div>
          <div><dt>The solution</dt><dd>{project.solution}</dd></div>
        </dl>

        <ul className="tags" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="pill pill--outline">{t}</li>
          ))}
        </ul>
        <Button to={href} variant="ghost">Read case study</Button>
      </Reveal>
    </article>
  );
}
