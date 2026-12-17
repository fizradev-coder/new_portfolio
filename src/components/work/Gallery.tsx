import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Project } from '../../data/portfolio';
import { Browser, Phone } from './ProjectMedia';

/** Every screen of a project, full size. Click any screen to open it in a lightbox (←/→ to browse, Esc to close). */
export function Gallery({ project }: { project: Project }) {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const s = project.screens;
  const desk = project.device === 'desktop';
  const close = () => { setOpen(null); opener.current?.focus(); };

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % s.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + s.length) % s.length));
    };
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  });

  return (
    <>
      <ul className={`gal${desk ? ' gal--desk' : ''}`}>
        {s.map((src, i) => (
          <li key={src}>
            <button type="button" className="gal__btn" aria-label={`Open screen ${i + 1} of ${s.length} full size`}
              onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}>
              {desk ? <Browser src={src} /> : <Phone src={src} />}
              <span className="gal__n">{String(i + 1).padStart(2, '0')}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && createPortal(
        <div className="lb" role="dialog" aria-modal="true" aria-label={`${project.title} screen ${open + 1} of ${s.length}`} onClick={close}>
          <button type="button" className="lb__x" onClick={close} aria-label="Close" autoFocus><X size={20} /></button>
          <button type="button" className="lb__nav lb__nav--l" aria-label="Previous screen" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + s.length) % s.length); }}><ArrowLeft size={20} /></button>
          <img className="lb__img" src={s[open]} alt={`${project.title} — screen ${open + 1}`} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lb__nav lb__nav--r" aria-label="Next screen" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % s.length); }}><ArrowRight size={20} /></button>
          <p className="lb__cap">{open + 1} / {s.length}</p>
        </div>, document.body)}
    </>
  );
}
