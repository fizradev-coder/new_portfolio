import type { Project } from '../../data/portfolio';

/** Premium handset frame: titanium rim, side buttons, glass sheen and a dynamic island. */
export function Phone({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={`pf ${className}`}>
      <i className="pf__b pf__b--1" aria-hidden="true" /><i className="pf__b pf__b--2" aria-hidden="true" /><i className="pf__b pf__b--3" aria-hidden="true" /><i className="pf__b pf__b--4" aria-hidden="true" />
      <span className="pf__screen">
        <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
        <span className="pf__glass" aria-hidden="true" />
      </span>
    </span>
  );
}

export function Browser({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  return (
    <span className={`df ${className}`}>
      <span className="df__bar" aria-hidden="true"><i /><i /><i /><b /></span>
      <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}

/** Two screens side by side (phones) or one browser window (desktop). */
export function ProjectMedia({ project }: { project: Project }) {
  const s = project.screens;
  if (project.device === 'desktop') {
    return (
      <div className="pm pm--desk">
        <Browser src={s[0]} alt={`${project.title} — ${project.category}`} />
      </div>
    );
  }
  return (
    <div className="pm pm--duo" role="img" aria-label={`${project.title} — ${project.category}`}>
      <Phone src={s[0]} className="pm__a" />
      <Phone src={s[1] ?? s[0]} className="pm__b" />
    </div>
  );
}
