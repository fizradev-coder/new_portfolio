import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { SectionLink } from '../layout/sectionNav';
import { Magnetic } from './Magnetic';

type Props = {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  to?: string;
  href?: string;
  section?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
  arrow?: boolean;
  className?: string;
  magnetic?: boolean;
};

/** Pill button — the brand's core shape — with the ↘ arrow motif. */
export function Button({
  children,
  variant = 'primary',
  to,
  href,
  section,
  onClick,
  type = 'button',
  disabled,
  external,
  arrow = true,
  className = '',
  magnetic = true,
}: Props) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowDownRight size={18} strokeWidth={1.75} />
        </span>
      )}
    </>
  );
  let el: ReactNode;
  if (section) el = <SectionLink id={section} className={cls}>{inner}</SectionLink>;
  else if (to) el = <Link to={to} className={cls}>{inner}</Link>;
  else if (href)
    el = (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  else
    el = (
      <button type={type} className={cls} onClick={onClick} disabled={disabled}>
        {inner}
      </button>
    );
  return magnetic ? <Magnetic>{el}</Magnetic> : <>{el}</>;
}
