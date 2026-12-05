import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered staggered section wrapper using GSAP + matchMedia.
 * Ensures elements stay accessible and visible under prefers-reduced-motion.
 */
export function RevealSection({ children, className = '', id, ...rest }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const items = el.querySelectorAll('[data-reveal]');
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOk: '(prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { reduced } = context.conditions;
          if (reduced) {
            gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
            return;
          }

          gsap.fromTo(
            items,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} id={id} className={className} {...rest}>
      {children}
    </section>
  );
}

/**
 * Clean Motion wrapper for route transitions.
 */
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
