import React from 'react';

export const DevYantraIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 36,
  className = '',
}) => (
  <svg
    viewBox="0 0 64 64"
    width={size}
    height={size}
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <circle cx="17" cy="17" r="13" fill="#FF5A87" />
    <path d="M34 30V4A26 26 0 0 1 60 30Z" fill="#FFC53D" />
    <rect x="4" y="34" width="26" height="26" rx="8" fill="#4D8DFF" />
    <path
      d="M47 35L60 59H34Z"
      fill="#3FDC96"
      stroke="#3FDC96"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  </svg>
);

export const DevYantraLockup: React.FC<{ onInk?: boolean; size?: 'sm' | 'md' }> = ({
  onInk = false,
  size = 'md',
}) => (
  <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
    <DevYantraIcon size={size === 'sm' ? 30 : 36} />
    <span
      className={`font-[family-name:var(--font-soft)] font-bold tracking-tight ${
        size === 'sm' ? 'text-xl' : 'text-2xl'
      } ${onInk ? 'text-[#FFF9ED]' : 'text-[#14123A]'}`}
    >
      DevYantra
    </span>
  </span>
);

export const SquiggleSvg: React.FC<{ color?: string; className?: string }> = ({
  color = '#FF5A87',
  className = '',
}) => (
  <svg viewBox="0 0 120 42" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 24 Q 20 -2 34 24 T 62 24 T 90 24 T 114 20"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
    />
  </svg>
);

export const ZigzagSvg: React.FC<{ color?: string; className?: string }> = ({
  color = '#3FDC96',
  className = '',
}) => (
  <svg viewBox="0 0 110 40" fill="none" aria-hidden="true" className={className}>
    <path
      d="M8 30 L 28 10 L 48 30 L 68 10 L 88 30 L 102 16"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GearSvg: React.FC<{ color?: string; className?: string; rotation?: number }> = ({
  color = '#FF5A87',
  className = '',
  rotation = 0,
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{
      color,
      transform: `rotate(${rotation}deg)`,
      transition: 'transform 120ms linear',
    }}
  >
    <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="12" />
    <circle
      cx="50"
      cy="50"
      r="40"
      stroke="currentColor"
      strokeWidth="10"
      strokeDasharray="8.4 12.54"
    />
  </svg>
);

export const WaveDivider: React.FC<{ nextBg: string; className?: string }> = ({
  nextBg,
  className = '',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1200 80"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`block w-full h-12 md:h-16 ${className}`}
  >
    <path
      d="M0 48C150 0 300 96 450 48S750 0 900 48 1100 80 1200 40V80H0Z"
      fill={nextBg}
    />
  </svg>
);

export const LayeredBands: React.FC<{
  variant: 'sunrise' | 'sky' | 'mint';
  className?: string;
}> = ({ variant, className = '' }) => {
  const palette = {
    sunrise: { top: '#FFEDC6', mid: '#FFC53D', bot: '#FF5A87' },
    sky: { top: '#CFE0FF', mid: '#4D8DFF', bot: '#14123A' },
    mint: { top: '#CBF5E0', mid: '#3FDC96', bot: '#4D8DFF' },
  }[variant];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect width="300" height="200" fill={palette.top} />
      <path d="M0 84Q75 58 150 76T300 66V200H0Z" fill={palette.mid} />
      <path d="M0 146Q90 116 170 138T300 128V200H0Z" fill={palette.bot} />
    </svg>
  );
};

export const CodeWindowSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 260 190" role="img" aria-label="Code window" className={className}>
    <rect x="20" y="20" width="224" height="164" rx="22" fill="#FFC53D" />
    <rect x="8" y="8" width="224" height="164" rx="22" fill="#fff" />
    <path d="M8 52V30A22 22 0 0 1 30 8H210A22 22 0 0 1 232 30V52Z" fill="#CFE0FF" />
    <circle cx="32" cy="30" r="6.5" fill="#FF5A87" />
    <circle cx="52" cy="30" r="6.5" fill="#FFC53D" />
    <circle cx="72" cy="30" r="6.5" fill="#3FDC96" />
    <rect x="28" y="68" width="54" height="10" rx="5" fill="#FF5A87" />
    <rect x="90" y="68" width="80" height="10" rx="5" fill="#E3E8F0" />
    <rect x="44" y="88" width="44" height="10" rx="5" fill="#4D8DFF" />
    <rect x="96" y="88" width="70" height="10" rx="5" fill="#3FDC96" />
    <rect x="44" y="108" width="90" height="10" rx="5" fill="#E3E8F0" />
    <rect x="142" y="108" width="36" height="10" rx="5" fill="#FFC53D" />
    <rect x="60" y="128" width="50" height="10" rx="5" fill="#3FDC96" />
    <rect x="118" y="128" width="66" height="10" rx="5" fill="#E3E8F0" />
    <rect x="28" y="148" width="30" height="10" rx="5" fill="#FF5A87" />
  </svg>
);

export const TerminalSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 260 190" role="img" aria-label="Terminal window" className={className}>
    <rect x="20" y="20" width="224" height="164" rx="22" fill="#FF5A87" />
    <rect x="8" y="8" width="224" height="164" rx="22" fill="#14123A" stroke="#5B4B8A" strokeWidth="2" />
    <circle cx="32" cy="30" r="6.5" fill="#FF5A87" />
    <circle cx="52" cy="30" r="6.5" fill="#FFC53D" />
    <circle cx="72" cy="30" r="6.5" fill="#3FDC96" />
    <path
      d="M30 72l14 10-14 10"
      fill="none"
      stroke="#3FDC96"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="56" y="77" width="84" height="10" rx="5" fill="#FFF9ED" />
    <rect x="30" y="106" width="120" height="10" rx="5" fill="#5B4B8A" />
    <rect x="30" y="126" width="84" height="10" rx="5" fill="#5B4B8A" />
    <rect x="30" y="146" width="14" height="18" rx="3" fill="#FFC53D" />
  </svg>
);

export const LaptopSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 170"
    role="img"
    aria-label="Laptop showing the DevYantra shapes"
    className={className}
  >
    <rect x="50" y="10" width="180" height="118" rx="16" fill="#14123A" />
    <rect x="60" y="20" width="160" height="98" rx="8" fill="#FFF9ED" />
    <circle cx="126" cy="54" r="14" fill="#FF5A87" />
    <path d="M146 68V40A28 28 0 0 1 174 68Z" fill="#FFC53D" />
    <rect x="112" y="74" width="28" height="28" rx="8" fill="#4D8DFF" />
    <path
      d="M160 74L174 102H146Z"
      fill="#3FDC96"
      stroke="#3FDC96"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M20 128H260V134A12 12 0 0 1 248 146H32A12 12 0 0 1 20 134Z" fill="#E3E8F0" />
    <rect x="110" y="128" width="60" height="8" rx="4" fill="#CFE0FF" />
  </svg>
);

export const CursorsSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="8 8 224 150"
    role="img"
    aria-label="Three live cursors with name tags"
    className={className}
  >
    <rect x="118" y="52" width="104" height="18" rx="4" fill="#CFE0FF" />
    <g transform="translate(18 18)">
      <path
        d="M0 0V26L7 20L12 31L17 29L12 18H21Z"
        fill="#FF5A87"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="14" y="28" width="52" height="22" rx="11" fill="#FF5A87" />
      <text
        x="40"
        y="43"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="12"
        fill="#14123A"
      >
        Asha
      </text>
    </g>
    <g transform="translate(146 50)">
      <path
        d="M0 0V26L7 20L12 31L17 29L12 18H21Z"
        fill="#4D8DFF"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="14" y="28" width="42" height="22" rx="11" fill="#4D8DFF" />
      <text
        x="35"
        y="43"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="12"
        fill="#14123A"
      >
        Dev
      </text>
    </g>
    <g transform="translate(64 100)">
      <path
        d="M0 0V26L7 20L12 31L17 29L12 18H21Z"
        fill="#3FDC96"
        stroke="#fff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect x="14" y="28" width="50" height="22" rx="11" fill="#3FDC96" />
      <text
        x="39"
        y="43"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="600"
        fontSize="12"
        fill="#14123A"
      >
        Zoya
      </text>
    </g>
  </svg>
);

export const RocketSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 220"
    role="img"
    aria-label="Rocket built from the brand shapes"
    className={className}
  >
    <defs>
      <clipPath id="dy-rocket-body">
        <path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z" />
      </clipPath>
    </defs>
    <path
      d="M62 166H98L80 206Z"
      fill="#FF5A87"
      stroke="#FF5A87"
      strokeWidth="8"
      strokeLinejoin="round"
    />
    <path
      d="M70 166H90L80 186Z"
      fill="#FFC53D"
      stroke="#FFC53D"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path d="M54 118C30 124 18 146 18 176C38 172 54 162 54 154Z" fill="#FFC53D" />
    <path d="M106 118C130 124 142 146 142 176C122 172 106 162 106 154Z" fill="#FFC53D" />
    <path d="M80 14C112 46 114 100 108 168H52C46 100 48 46 80 14Z" fill="#4D8DFF" />
    <rect x="40" y="0" width="80" height="54" fill="#3FDC96" clipPath="url(#dy-rocket-body)" />
    <circle cx="80" cy="96" r="19" fill="#FFF9ED" />
    <circle cx="80" cy="96" r="12" fill="#FF5A87" />
    <circle cx="128" cy="44" r="4" fill="#FFC53D" />
    <circle cx="26" cy="64" r="3.5" fill="#FF5A87" />
    <circle cx="136" cy="104" r="3" fill="#4D8DFF" />
  </svg>
);

export const CommitGraphSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 120"
    role="img"
    aria-label="Commit graph with a branch and a merge"
    className={className}
  >
    <g fill="none" strokeWidth="8" strokeLinecap="round">
      <path d="M24 84H236" stroke="#E3E8F0" />
      <path d="M64 84C84 84 84 36 108 36H152C176 36 176 84 196 84" stroke="#4D8DFF" />
    </g>
    <g stroke="#FFF9ED" strokeWidth="5">
      <circle cx="24" cy="84" r="13" fill="#FF5A87" />
      <circle cx="64" cy="84" r="13" fill="#FFC53D" />
      <circle cx="108" cy="36" r="13" fill="#4D8DFF" />
      <circle cx="152" cy="36" r="13" fill="#3FDC96" />
      <circle cx="196" cy="84" r="13" fill="#FF5A87" />
      <circle cx="236" cy="84" r="13" fill="#FFC53D" />
    </g>
  </svg>
);

export const AvatarStackSvg: React.FC<{ label?: string; className?: string }> = ({
  label = 'Early builders waiting',
  className = '',
}) => (
  <svg viewBox="0 0 260 80" role="img" aria-label={label} className={className}>
    <circle cx="36" cy="40" r="26" fill="#FF5A87" stroke="#FFF9ED" strokeWidth="5" />
    <circle cx="28" cy="35" r="3" fill="#14123A" />
    <circle cx="44" cy="35" r="3" fill="#14123A" />
    <path d="M28 46q8 7 16 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />

    <circle cx="74" cy="40" r="26" fill="#FFC53D" stroke="#FFF9ED" strokeWidth="5" />
    <circle cx="66" cy="35" r="3" fill="#14123A" />
    <circle cx="82" cy="35" r="3" fill="#14123A" />
    <path d="M66 46q8 7 16 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />

    <circle cx="112" cy="40" r="26" fill="#4D8DFF" stroke="#FFF9ED" strokeWidth="5" />
    <circle cx="104" cy="35" r="3" fill="#14123A" />
    <circle cx="120" cy="35" r="3" fill="#14123A" />
    <path d="M104 46q8 7 16 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />

    <circle cx="150" cy="40" r="26" fill="#3FDC96" stroke="#FFF9ED" strokeWidth="5" />
    <circle cx="142" cy="35" r="3" fill="#14123A" />
    <circle cx="158" cy="35" r="3" fill="#14123A" />
    <path d="M142 46q8 7 16 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />

    <rect x="176" y="14" width="76" height="52" rx="26" fill="#14123A" />
    <text
      x="214"
      y="47"
      textAnchor="middle"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      fontSize="18"
      fill="#FFF9ED"
    >
      Join
    </text>
  </svg>
);

export const CrewSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 300 180"
    role="img"
    aria-label="Three people built from circles and the brand shapes"
    className={className}
  >
    <g transform="translate(24 82)">
      <rect x="0" y="4" width="72" height="70" rx="26" fill="#4D8DFF" />
      <circle cx="36" cy="-26" r="24" fill="#FF5A87" />
      <circle cx="28" cy="-30" r="3" fill="#14123A" />
      <circle cx="44" cy="-30" r="3" fill="#14123A" />
      <path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />
    </g>
    <g transform="translate(114 62)">
      <path d="M0 74V4A70 70 0 0 1 70 74Z" fill="#FFC53D" />
      <circle cx="36" cy="-26" r="24" fill="#4D8DFF" />
      <circle cx="28" cy="-30" r="3" fill="#14123A" />
      <circle cx="44" cy="-30" r="3" fill="#14123A" />
      <path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />
    </g>
    <g transform="translate(204 86)">
      <path
        d="M36 10L66 70H6Z"
        fill="#3FDC96"
        stroke="#3FDC96"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="-26" r="24" fill="#FFC53D" />
      <circle cx="28" cy="-30" r="3" fill="#14123A" />
      <circle cx="44" cy="-30" r="3" fill="#14123A" />
      <path d="M29 -20q7 7 14 0" fill="none" stroke="#14123A" strokeWidth="3.2" strokeLinecap="round" />
    </g>
  </svg>
);

export const NetworkSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 300 200"
    role="img"
    aria-label="Community network of connected members"
    className={className}
  >
    <g stroke="#CFE0FF" strokeWidth="6" strokeLinecap="round">
      <path d="M150 100L50 50M150 100L252 56M150 100L62 150M150 100L246 148M150 100V28" />
    </g>
    <circle cx="150" cy="28" r="9" fill="#FF5A87" stroke="#FFF9ED" strokeWidth="4" />
    <g stroke="#FFF9ED" strokeWidth="8" paintOrder="stroke" strokeLinejoin="round">
      <circle cx="50" cy="50" r="20" fill="#FF5A87" />
      <path d="M232 76V36A40 40 0 0 1 272 76Z" fill="#FFC53D" />
      <rect x="42" y="130" width="40" height="40" rx="12" fill="#4D8DFF" />
      <path d="M246 128L268 168H224Z" fill="#3FDC96" />
    </g>
    <rect x="122" y="72" width="56" height="56" rx="18" fill="#14123A" />
    <circle cx="139" cy="89" r="6.5" fill="#FF5A87" />
    <circle cx="161" cy="89" r="6.5" fill="#FFC53D" />
    <circle cx="139" cy="111" r="6.5" fill="#4D8DFF" />
    <circle cx="161" cy="111" r="6.5" fill="#3FDC96" />
  </svg>
);

export const BracketsSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 220 120" role="img" aria-label="Code brackets" className={className}>
    <g fill="none" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
      <path d="M70 24L28 60L70 96" stroke="#FF5A87" />
      <path d="M124 18L96 102" stroke="#FFC53D" />
      <path d="M150 24L192 60L150 96" stroke="#4D8DFF" />
    </g>
  </svg>
);

export const SignalSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 160"
    role="img"
    aria-label="Live signal made of quarter-circle arcs"
    className={className}
  >
    <g fill="none" strokeWidth="14" strokeLinecap="round">
      <path d="M24 92A44 44 0 0 1 68 136" stroke="#FFC53D" />
      <path d="M24 56A80 80 0 0 1 104 136" stroke="#FF5A87" />
      <path d="M24 20A116 116 0 0 1 140 136" stroke="#4D8DFF" />
    </g>
    <circle cx="24" cy="136" r="13" fill="#14123A" />
  </svg>
);

export const KeycapsSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 300 76"
    role="img"
    aria-label="Keyboard keys: Ctrl, Esc, Enter"
    className={className}
  >
    <rect x="4" y="14" width="84" height="56" rx="16" fill="#14123A" />
    <rect x="4" y="6" width="84" height="56" rx="16" fill="#fff" stroke="#14123A" strokeWidth="2" />
    <text
      x="46"
      y="43"
      textAnchor="middle"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      fontSize="19"
      fill="#14123A"
    >
      Ctrl
    </text>
    <rect x="100" y="14" width="64" height="56" rx="16" fill="#14123A" />
    <rect x="100" y="6" width="64" height="56" rx="16" fill="#fff" stroke="#14123A" strokeWidth="2" />
    <text
      x="132"
      y="43"
      textAnchor="middle"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      fontSize="19"
      fill="#14123A"
    >
      Esc
    </text>
    <rect x="180" y="14" width="116" height="56" rx="16" fill="#14123A" />
    <rect x="180" y="6" width="116" height="56" rx="16" fill="#FFC53D" stroke="#14123A" strokeWidth="2" />
    <text
      x="238"
      y="43"
      textAnchor="middle"
      fontFamily="Poppins, sans-serif"
      fontWeight="600"
      fontSize="19"
      fill="#14123A"
    >
      Enter
    </text>
  </svg>
);

