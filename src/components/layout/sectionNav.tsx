import { useCallback, type MouseEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/** Smooth-scroll to a section on Home; from other routes, navigate home first. */
export function useSectionNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id: string) => {
      if (pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById(id)?.focus({ preventScroll: true });
      } else {
        navigate('/', { state: { scrollTo: id } });
      }
    },
    [navigate, pathname],
  );
}

export function SectionLink({
  id,
  className,
  children,
  onNavigate,
  ...rest
}: {
  id: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  'aria-current'?: 'true' | undefined;
}) {
  const go = useSectionNav();
  return (
    <a
      href={`#/${id === 'top' ? '' : `?s=${id}`}`}
      className={className}
      {...rest}
      onClick={(e: MouseEvent) => {
        e.preventDefault();
        onNavigate?.();
        go(id);
      }}
    >
      {children}
    </a>
  );
}
