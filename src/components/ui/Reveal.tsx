import { motion, useReducedMotion } from 'motion/react';
import { Fragment, type ReactNode } from 'react';

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Scroll-triggered fade/rise/de-blur. Plays once. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word-by-word masked reveal for headings.
 * `wordClass` lets callers style specific words (e.g. an accent word).
 */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  wordClass,
  onMount = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  wordClass?: (word: string) => string | undefined;
  /** animate on mount instead of on scroll-into-view */
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const trigger = onMount
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } };
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
        <span className="split__mask" aria-hidden="true">
          <motion.span
            className={`split__word ${wordClass?.(w) ?? ''}`}
            initial={reduce ? false : 'hide'}
            {...(reduce ? {} : trigger)}
            variants={{
              hide: { y: '110%', opacity: 0 },
              show: { y: '0%', opacity: 1, transition: { duration: 0.95, delay: delay + i * stagger, ease } },
            }}
          >
            {w}
          </motion.span>
        </span>
        {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}
