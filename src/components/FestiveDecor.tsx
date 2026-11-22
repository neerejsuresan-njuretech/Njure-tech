import React from 'react';

/**
 * Delicate architectural string-light strand placed cleanly along the header edge.
 * Alternating warm champagne gold, holly crimson, and alpine emerald mini bulbs.
 */
export const FestiveLightsStrip: React.FC = () => {
  const bulbs = [
    { x: 4, color: '#F5C85B', glow: 'rgba(245, 200, 91, 0.55)', delay: '0s' },
    { x: 10, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.5)', delay: '0.7s' },
    { x: 16, color: '#10B981', glow: 'rgba(16, 185, 129, 0.5)', delay: '1.4s' },
    { x: 22, color: '#F5C85B', glow: 'rgba(245, 200, 91, 0.55)', delay: '0.3s' },
    { x: 28, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.5)', delay: '1.1s' },
    { x: 34, color: '#FDE68A', glow: 'rgba(253, 230, 138, 0.55)', delay: '1.8s' },
    { x: 40, color: '#10B981', glow: 'rgba(16, 185, 129, 0.5)', delay: '0.5s' },
    { x: 46, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.5)', delay: '1.3s' },
    { x: 52, color: '#F5C85B', glow: 'rgba(245, 200, 91, 0.55)', delay: '0.2s' },
    { x: 58, color: '#10B981', glow: 'rgba(16, 185, 129, 0.5)', delay: '0.9s' },
    { x: 64, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.5)', delay: '1.6s' },
    { x: 70, color: '#F5C85B', glow: 'rgba(245, 200, 91, 0.55)', delay: '0.4s' },
    { x: 76, color: '#10B981', glow: 'rgba(16, 185, 129, 0.5)', delay: '1.2s' },
    { x: 82, color: '#DC2626', glow: 'rgba(220, 38, 38, 0.5)', delay: '0.8s' },
    { x: 88, color: '#FDE68A', glow: 'rgba(253, 230, 138, 0.55)', delay: '1.5s' },
    { x: 94, color: '#10B981', glow: 'rgba(16, 185, 129, 0.5)', delay: '0.6s' },
  ];

  return (
    <div
      className="relative w-full h-3 overflow-hidden pointer-events-none select-none bg-gradient-to-r from-[#0B1F1A] via-[#132E27] to-[#0B1F1A]"
      aria-hidden="true"
    >
      {/* Subtle golden wire curve */}
      <svg
        className="w-full h-full block"
        viewBox="0 0 1200 12"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0,2 Q150,9 300,2 T600,2 T900,2 T1200,2"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* Delicate twinkling bulbs */}
      <div className="absolute inset-0 max-w-7xl mx-auto">
        {bulbs.map((b, i) => (
          <span
            key={i}
            className="festive-bulb absolute top-1.5 w-1.5 h-2 rounded-full"
            style={{
              left: `${b.x}%`,
              backgroundColor: b.color,
              boxShadow: `0 0 6px 1px ${b.glow}`,
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * Crisp inline vector 8-point New Year star / winter snowflake emblem.
 */
export const HolidayStarIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 2L14.2 9.2L21.5 12L14.2 14.8L12 22L9.8 14.8L2.5 12L9.8 9.2L12 2Z"
      fill="currentColor"
    />
    <path
      d="M18.5 5.5L17.4 8.2L14.7 9.3M5.5 18.5L6.6 15.8L9.3 14.7M5.5 5.5L8.2 6.6L9.3 9.3M18.5 18.5L15.8 17.4L14.7 14.7"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.6"
    />
  </svg>
);

/**
 * Subtle geometric snowflake watermark accent for dark or light festive panels.
 */
export const GeometricSnowflakeAccent: React.FC<{ className?: string }> = ({ className = 'w-48 h-48' }) => (
  <svg
    className={className}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="18" />
          <polyline points="86,42 100,28 114,42" />
          <polyline points="90,64 100,54 110,64" />
          <line x1="100" y1="78" x2="92" y2="70" />
          <line x1="100" y1="78" x2="108" y2="70" />
        </g>
      ))}
      <polygon points="100,84 114,92 114,108 100,116 86,108 86,92" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="3.5" fill="currentColor" />
    </g>
  </svg>
);

/**
 * Refined holly & berries micro-emblem for holiday headers.
 */
export const HollyEmblem: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M12 12C9 8.5 5.5 7.5 3 9C4.5 11.5 4.2 14 2.5 16C5.5 16.2 8.8 15.2 12 12Z"
      fill="#15803D"
      stroke="#16A34A"
      strokeWidth="0.8"
    />
    <path
      d="M12 12C15 8.5 18.5 7.5 21 9C19.5 11.5 19.8 14 21.5 16C18.5 16.2 15.2 15.2 12 12Z"
      fill="#15803D"
      stroke="#16A34A"
      strokeWidth="0.8"
    />
    <circle cx="12" cy="12" r="2.2" fill="#DC2626" />
    <circle cx="9.8" cy="13.8" r="1.7" fill="#B91C1C" />
    <circle cx="14.2" cy="13.8" r="1.7" fill="#EF4444" />
  </svg>
);
