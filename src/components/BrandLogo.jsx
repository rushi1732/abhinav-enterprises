import { Link } from 'react-router-dom';

/**
 * Custom architectural brand emblem + wordmark for Abhinav Enterprises.
 * Geometry combines an engineering A-frame truss in Golden Yellow (#D4A92A)
 * and a structural foundation / core emblem in Deep Forest Green (#163828).
 */
export function BrandLogo({ variant = 'light', compact = false, to = '/' }) {
  const isDarkSurface = variant === 'dark';

  const content = (
    <span className="inline-flex items-center gap-3 group">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="Abhinav Enterprises Emblem"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M32 6L57 50H46.5L32 23.5L17.5 50H7L32 6Z"
          fill="#D4A92A"
        />
        <path
          d="M32 28.5L43.5 50H35.5L32 43L28.5 50H20.5L32 28.5Z"
          fill={isDarkSurface ? '#FFFFFF' : '#163828'}
        />
        <rect
          x="10"
          y="53.5"
          width="44"
          height="4.5"
          rx="1.5"
          fill={isDarkSurface ? '#D4A92A' : '#163828'}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isDarkSurface ? 'text-white' : 'text-brand-green'}`}
        >
          ABHINAV
          <span className="text-brand-gold ml-1.5 font-bold">ENTERPRISES</span>
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] mt-0.5 ${
            isDarkSurface ? 'text-white/75' : 'text-brand-muted'
          }`}
        >
          Civil &amp; Infrastructure EPC
        </span>
      </span>
    </span>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center rounded-md py-1 focus-visible:outline-2">
      {content}
    </Link>
  );
}
