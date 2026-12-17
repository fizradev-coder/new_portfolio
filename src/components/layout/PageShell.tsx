import { motion } from 'motion/react';
import { useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

const ease = [0.65, 0, 0.35, 1] as const;

/**
 * Route transition: a brand-coloured curtain rises over the old page,
 * then falls away to reveal the new one. Reset scroll while covered.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const { state } = useLocation();
  useLayoutEffect(() => {
    if (!(state as { scrollTo?: string } | null)?.scrollTo) window.scrollTo(0, 0);
  }, [state]);

  return (
    <motion.div initial="enter" animate="in" exit="out">
      <motion.div
        className="curtain"
        aria-hidden="true"
        variants={{
          enter: { y: '0%' },
          in: { y: '101%', transition: { duration: 0.75, ease, delay: 0.05 } },
          out: { y: '0%', transition: { duration: 0.55, ease } },
        }}
      />
      {children}
    </motion.div>
  );
}
