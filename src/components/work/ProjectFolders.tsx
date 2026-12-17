import { Link } from 'react-router-dom';
import { projects } from '../../data/portfolio';

const SLOTS = 7;

/** Seven glass folders. Hover shows a floating thumbnail; click opens the case study. */
export function ProjectFolders() {
  const empty = Math.max(0, SLOTS - projects.length);
  return (
    <ul className="folders" aria-label="All projects">
      {projects.map((p, i) => (
        <li key={p.slug}>
          <Link to={`/work/${p.slug}`} className="folder" aria-label={`Case study: ${p.title}, ${p.category}`}>
            <span className="folder__tab" aria-hidden="true" />
            <span className="folder__n">{String(i + 1).padStart(2, '0')}</span>
            <b>{p.title}</b>
            <small>{p.category}</small>
            <span className="folder__pop" aria-hidden="true">
              <span className="folder__thumb">
                <img src={p.image ?? p.screens[0]} alt="" loading="lazy" />
              </span>
              <em>View case study ↘</em>
            </span>
          </Link>
        </li>
      ))}
      {Array.from({ length: empty }).map((_, i) => (
        <li key={`e${i}`} aria-hidden="true">
          <span className="folder folder--empty">
            <span className="folder__tab" />
            <span className="folder__n">{String(projects.length + i + 1).padStart(2, '0')}</span>
            <b>Coming soon</b>
            <small>Placeholder</small>
          </span>
        </li>
      ))}
    </ul>
  );
}
