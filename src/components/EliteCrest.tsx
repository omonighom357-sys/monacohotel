interface EliteCrestProps {
  className?: string;
  variant?: 'dark' | 'light';
}

/**
 * Architectural monogram crest for Elite Hotel,
 * inspired by the charcoal-slate facade, white trim, and gold-inlaid headboard.
 */
export function EliteCrest({ className = 'w-10 h-10', variant = 'dark' }: EliteCrestProps) {
  const bg = variant === 'light' ? '#F6F7F8' : '#0E1214';
  const stroke = variant === 'light' ? '#0E1214' : '#C9A45C';
  const innerStroke = variant === 'light' ? 'rgba(14,18,20,0.32)' : 'rgba(201,164,92,0.45)';
  const textFill = variant === 'light' ? '#0E1214' : '#F6F7F8';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Elite Hotel Crest"
    >
      <circle cx="60" cy="60" r="57" fill={bg} stroke={stroke} strokeWidth="2.5" />
      <circle cx="60" cy="60" r="50" stroke={innerStroke} strokeWidth="1" />
      {/* Subtle architectural pediment crown */}
      <path
        d="M42 36 L60 24 L78 36"
        stroke="#C9A45C"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hairline horizontal divider */}
      <line x1="36" y1="84" x2="84" y2="84" stroke="#C9A45C" strokeWidth="1.2" strokeOpacity="0.85" />
      {/* Geometric diamond accent matching pillow motif */}
      <path d="M60 80 L63.5 84 L60 88 L56.5 84 Z" fill="#C9A45C" />
      {/* Display serif E monogram */}
      <text
        x="60"
        y="71"
        textAnchor="middle"
        fill={textFill}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="50"
        fontWeight="600"
        letterSpacing="1"
      >
        E
      </text>
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill={variant === 'light' ? '#4F5961' : '#C9A45C'}
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="3.4"
      >
        ELITE
      </text>
    </svg>
  );
}
