interface ArevakhachProps {
  className?: string;
  size?: number;
}

export function Arevakhach({ className = "", size = 80 }: ArevakhachProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="arev-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5d76e" />
          <stop offset="55%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8a6d1f" />
        </radialGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#arev-gold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer ring */}
        <circle cx="100" cy="100" r="90" opacity="0.6" />
        <circle cx="100" cy="100" r="78" opacity="0.4" />

        {/* Eight curved arms (swirling sun) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45} 100 100)`}>
            <path
              d="M100 100 Q 105 60 100 20 Q 130 35 138 62 Q 122 55 100 60"
              fill="url(#arev-gold)"
              opacity="0.9"
              stroke="none"
            />
            <path
              d="M100 100 Q 105 60 100 20 Q 130 35 138 62 Q 122 55 100 60"
              fill="none"
              stroke="#a8842a"
              strokeWidth="0.8"
              opacity="0.7"
            />
          </g>
        ))}

        {/* Center medallion */}
        <circle cx="100" cy="100" r="14" fill="#1a1411" stroke="url(#arev-gold)" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="6" fill="url(#arev-gold)" stroke="none" />
      </g>
    </svg>
  );
}
