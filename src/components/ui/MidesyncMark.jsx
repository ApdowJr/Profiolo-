import { useId } from 'react';

/**
 * Official Midesync brand mark (the tilted navy card used on midesync.com,
 * including its favicon/header logo). Decorative wherever the word
 * "Midesync" appears next to it, so it is hidden from assistive technology.
 */
export default function MidesyncMark({ className = '' }) {
  const gradientId = `ms-card-face-${useId().replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="10"
          y1="12"
          x2="54"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#141d31" />
          <stop offset="1" stopColor="#050912" />
        </linearGradient>
      </defs>
      <g transform="rotate(-8 32 32)">
        <rect x="12" y="15" width="46" height="46" rx="12" fill="#02050c" />
        <rect x="9" y="10" width="46" height="46" rx="12" fill={`url(#${gradientId})`} />
        <rect x="15" y="16" width="34" height="34" rx="8" fill="#fff" />
        <path
          d="M21 33c4 8 18 8 22 0"
          fill="none"
          stroke="#050912"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="39.5" rx="3.5" ry="2" fill="#fff" />
      </g>
    </svg>
  );
}
