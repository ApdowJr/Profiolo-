import { useEffect, useRef, useState } from 'react';

/**
 * Reveals children once when they scroll into view.
 *
 * - CSS handles the transition, so there is no animation library in the bundle.
 * - `prefers-reduced-motion` shows everything immediately (see index.css).
 * - A short fallback timer makes sure content is never left hidden if the
 *   IntersectionObserver never fires.
 */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -64px 0px', threshold: 0.01 }
    );

    observer.observe(node);

    // Safety net for the rare case the observer never fires while the block is
    // on screen. Off-screen blocks keep their reveal for when they are reached.
    const fallback = window.setTimeout(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) setVisible(true);
    }, 2000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
