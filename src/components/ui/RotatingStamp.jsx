export default function RotatingStamp({ className = '' }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="stamp-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" fill="none" />
        </defs>
        <text fill="currentColor" fontSize="13.5" fontWeight="700" letterSpacing="3.5">
          <textPath href="#stamp-circle">HIRE ME • HIRE ME • HIRE ME • </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-2xl">✦</span>
    </div>
  );
}