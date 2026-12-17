import { identity, footer, socials } from '../../data/portfolio';
import { SectionLink } from './sectionNav';

export function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {identity.name}. {footer.note}</span>
      <ul className="footer__links">
        {socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          </li>
        ))}
      </ul>
      <SectionLink id="top">Back to top ↑</SectionLink>
    </footer>
  );
}
