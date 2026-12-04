/**
 * Lightweight entrance wrapper.
 *
 * The animation runs on mount (CSS only) instead of waiting for an
 * IntersectionObserver, so content is always rendered and can never be left
 * invisible in a screenshot, a print view, or an unusual browser. Delays are
 * capped so nothing lingers longer than a moment.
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
