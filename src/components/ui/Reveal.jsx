/**
 * Lightweight entrance wrapper.
 *
 * The animation runs on mount (CSS only) instead of waiting for a scroll
 * trigger, so content is always rendered and can never be left invisible
 * for a screenshot, a print view, no-JS hydration, or an unusual browser.
 * Delays are capped so nothing lingers. `prefers-reduced-motion` disables
 * the motion in CSS.
 */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const delayInSeconds = Math.min(delay, 0.16);

  return (
    <Tag
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delayInSeconds}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
