import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { identity, nav } from '../../data/portfolio';
import { SectionLink } from './sectionNav';
import { Availability } from './Availability';

export function Nav() {
  const { pathname } = useLocation();
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the section currently in view (home only)
  useEffect(() => {
    if (pathname !== '/') return setActive('');
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <Link to="/" className="nav__brand" aria-label={`${identity.name} — home`}>
          <span className="nav__mark" aria-hidden="true">{identity.initials}</span>
          <span className="nav__name">{identity.name}</span>
        </Link>

        <nav className="nav__pill" aria-label="Primary">
          {nav.map((n) => (
            <SectionLink key={n.id} id={n.id} className={`nav__link ${active === n.id ? 'is-active' : ''}`} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </SectionLink>
          ))}
        </nav>

        <div className="nav__right">
          <span className="nav__avail"><Availability compact /></span>
          <SectionLink id="contact" className="nav__cta">Let’s talk <span aria-hidden="true">↘</span></SectionLink>
          <button
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <SectionLink id={n.id} onNavigate={() => setOpen(false)}>
                    <span className="menu__n">0{i + 1}</span>
                    {n.label}
                  </SectionLink>
                </motion.li>
              ))}
            </ul>
            <div className="menu__foot">
              <Availability />
              <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
