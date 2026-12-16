import { useId } from 'react';

/**
 * Apdow Jr brand mark — a sculpted, dual-plane "A" monogram set inside an
 * obsidian-charcoal squircle with a warm orange rim highlight and inner aura.
 * Decorative next to the wordmark text, so it is hidden from assistive tech.
 */
export default function ApdowMark({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const tileId = `apdow-tile-${uid}`;
  const auraId = `apdow-aura-${uid}`;
  const rimId = `apdow-rim-${uid}`;
  const wingId = `apdow-wing-${uid}`;
  const foldId = `apdow-fold-${uid}`;
  const glowId = `apdow-glow-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={tileId} x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#271D1A" />
          <stop offset="0.55" stopColor="#171210" />
          <stop offset="1" stopColor="#0D0A09" />
        </linearGradient>
        <radialGradient id={auraId} cx="0.45" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#FF6A3D" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#F2552C" stopOpacity="0.1" />
          <stop offset="1" stopColor="#171210" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={rimId} x1="8" y1="6" x2="118" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE7DC" stopOpacity="0.92" />
          <stop offset="0.28" stopColor="#FF8657" stopOpacity="0.55" />
          <stop offset="0.7" stopColor="#F2552C" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FF7A4A" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={wingId} x1="26" y1="24" x2="72" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF5F0" />
          <stop offset="0.38" stopColor="#FFB18E" />
          <stop offset="1" stopColor="#F2552C" />
        </linearGradient>
        <linearGradient id={foldId} x1="60" y1="45" x2="104" y2="99" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF9B70" />
          <stop offset="0.5" stopColor="#F2552C" />
          <stop offset="1" stopColor="#B82F0B" />
        </linearGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#F2552C" floodOpacity="0.28" />
        </filter>
      </defs>

      <rect x="4" y="4" width="120" height="120" rx="32" fill={`url(#${tileId})`} />
      <rect x="4" y="4" width="120" height="120" rx="32" fill={`url(#${auraId})`} />
      <rect
        x="4.8"
        y="4.8"
        width="118.4"
        height="118.4"
        rx="31.2"
        stroke={`url(#${rimId})`}
        strokeWidth="1.6"
      />

      <g filter={`url(#${glowId})`}>
        {/* Left ascending wing wrapping smoothly over the apex */}
        <path
          fill={`url(#${wingId})`}
          d="M25.5 99C23.2 99 22.1 96.8 23.1 94.7L55.2 29.5C58.6 22.7 69.4 22.7 72.8 29.5L77.6 39.2C78.6 41.2 77.6 43.5 75.6 44.4L61 50.6L43.2 95.8C42.3 97.8 40.3 99 38.1 99H25.5Z"
        />
        {/* Sculpted right wing and inner crossbar separated by a diagonal cut */}
        <path
          fill={`url(#${foldId})`}
          d="M65.8 56.2L72.2 68.8Q73.3 71 70.8 71H59.2C57.9 71 56.8 71.8 56.3 73L53.6 79.8C52.7 82 54.3 84.4 56.7 84.4H79.6L84.8 95.8C85.7 97.8 87.7 99 89.9 99H102.5C104.8 99 105.9 96.8 104.9 94.7L84 51.9C83.2 50.3 81.4 49.6 79.8 50.3L65.8 56.2Z"
        />
      </g>
    </svg>
  );
}
