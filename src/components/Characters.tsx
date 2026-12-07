import React, { useId } from 'react';

export type CharacterId = 'ping' | 'pixel' | 'quad' | 'delta' | 'pulse';
export type FaceId = 'happy' | 'wow' | 'sleepy' | 'wink' | 'stressed' | 'sad';

interface CharacterStickerProps {
  character: CharacterId;
  face?: FaceId;
  size?: number;
  tilt?: number;
  onInk?: boolean;
  className?: string;
  label?: string;
  onClick?: () => void;
}

function FaceStrokes({ face }: { face: FaceId }) {
  switch (face) {
    case 'happy':
      return (
        <>
          <path d="M74 90q10 11 20 0M108 90q10 11 20 0M82 114q19 20 38 0" />
        </>
      );
    case 'wow':
      return (
        <>
          <circle cx="84" cy="92" r="5.5" fill="#14123A" stroke="none" />
          <circle cx="118" cy="92" r="5.5" fill="#14123A" stroke="none" />
          <ellipse cx="101" cy="122" rx="8" ry="10" fill="#14123A" stroke="none" />
        </>
      );
    case 'sleepy':
      return (
        <>
          <path d="M74 94q10 7 20 0M108 94q10 7 20 0M92 120q9 6 18 0" />
          <path d="M138 58h14l-14 16h14M154 40h9l-9 10h9" strokeWidth="5" />
        </>
      );
    case 'wink':
      return (
        <>
          <circle cx="84" cy="92" r="5.5" fill="#14123A" stroke="none" />
          <path d="M108 96q10 -10 20 0M84 114q20 22 40 0" />
        </>
      );
    case 'stressed':
      return (
        <>
          <path d="M78 90l14 8 -14 8M124 90l-14 8 14 8M84 122q4 -7 8 0t8 0t8 0t8 0" />
        </>
      );
    case 'sad':
      return (
        <>
          <circle cx="84" cy="98" r="5.5" fill="#14123A" stroke="none" />
          <circle cx="118" cy="98" r="5.5" fill="#14123A" stroke="none" />
          <path d="M72 88l20 -7M130 88l-20 -7M86 130q15 -14 30 0" />
          <path d="M127 106q-7 11 0 15q7 -4 0 -15z" fill="#CFE0FF" stroke="none" />
        </>
      );
  }
}

export const CharacterSticker: React.FC<CharacterStickerProps> = ({
  character,
  face,
  size = 120,
  tilt = 0,
  onInk = false,
  className = '',
  label,
  onClick,
}) => {
  const uid = useId().replace(/:/g, '');
  const showFace = size >= 48;
  const shadowColor = onInk ? '#5B4B8A' : '#E3E8F0';

  const defaultFace: Record<CharacterId, FaceId> = {
    ping: 'happy',
    pixel: 'sad',
    quad: 'wow',
    delta: 'stressed',
    pulse: 'happy',
  };

  const activeFace = face ?? defaultFace[character];

  const renderShape = () => {
    const id = `shape-${character}-${uid}`;
    if (character === 'ping') {
      return (
        <>
          <defs>
            <circle id={id} cx="100" cy="100" r="64" />
          </defs>
          <use
            href={`#${id}`}
            fill={shadowColor}
            stroke={shadowColor}
            strokeWidth="22"
            strokeLinejoin="round"
            transform="translate(3 5)"
          />
          <use href={`#${id}`} fill="#fff" stroke="#fff" strokeWidth="22" strokeLinejoin="round" />
          <use href={`#${id}`} fill="#FF5A87" />
          {showFace && (
            <g
              transform="translate(4 -2)"
              fill="none"
              stroke="#14123A"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <FaceStrokes face={activeFace} />
            </g>
          )}
        </>
      );
    }

    if (character === 'pixel') {
      return (
        <>
          <defs>
            <rect id={id} x="40" y="40" width="120" height="120" rx="34" transform="rotate(12 100 100)" />
          </defs>
          <use
            href={`#${id}`}
            fill={shadowColor}
            stroke={shadowColor}
            strokeWidth="22"
            strokeLinejoin="round"
            transform="translate(3 5)"
          />
          <use href={`#${id}`} fill="#fff" stroke="#fff" strokeWidth="22" strokeLinejoin="round" />
          <use href={`#${id}`} fill="#4D8DFF" />
          {showFace && (
            <g
              transform="translate(-2 2) rotate(12 100 100)"
              fill="none"
              stroke="#14123A"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <FaceStrokes face={activeFace} />
            </g>
          )}
        </>
      );
    }

    if (character === 'quad') {
      return (
        <>
          <defs>
            <path id={id} d="M46 154V50A104 104 0 0 1 150 154Z" />
          </defs>
          <use
            href={`#${id}`}
            fill={shadowColor}
            stroke={shadowColor}
            strokeWidth="34"
            strokeLinejoin="round"
            transform="translate(3 5)"
          />
          <use href={`#${id}`} fill="#fff" stroke="#fff" strokeWidth="34" strokeLinejoin="round" />
          <use href={`#${id}`} fill="#FFC53D" stroke="#FFC53D" strokeWidth="12" strokeLinejoin="round" />
          {showFace &&
            (face === undefined || face === 'wow' ? (
              <>
                <circle cx="80" cy="108" r="12" fill="#fff" />
                <circle cx="116" cy="100" r="12" fill="#fff" />
                <circle cx="84" cy="105" r="5.5" fill="#14123A" />
                <circle cx="120" cy="97" r="5.5" fill="#14123A" />
                <path d="M90 134h16" fill="none" stroke="#14123A" strokeWidth="7" strokeLinecap="round" />
              </>
            ) : (
              <g
                transform="translate(-6 12)"
                fill="none"
                stroke="#14123A"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <FaceStrokes face={activeFace} />
              </g>
            ))}
        </>
      );
    }

    if (character === 'delta') {
      return (
        <>
          <defs>
            <path id={id} d="M100 42L160 152H40Z" />
          </defs>
          <use
            href={`#${id}`}
            fill={shadowColor}
            stroke={shadowColor}
            strokeWidth="36"
            strokeLinejoin="round"
            transform="translate(3 5)"
          />
          <use href={`#${id}`} fill="#fff" stroke="#fff" strokeWidth="36" strokeLinejoin="round" />
          <use href={`#${id}`} fill="#3FDC96" stroke="#3FDC96" strokeWidth="14" strokeLinejoin="round" />
          {showFace && (
            <g
              transform="translate(-2 26)"
              fill="none"
              stroke="#14123A"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <FaceStrokes face={activeFace} />
            </g>
          )}
        </>
      );
    }

    // pulse
    return (
      <>
        <defs>
          <path
            id={id}
            d="M100 162C34 118 30 62 70 50C88 45 100 58 100 70C100 58 112 45 130 50C170 62 166 118 100 162Z"
          />
        </defs>
        <use
          href={`#${id}`}
          fill={shadowColor}
          stroke={shadowColor}
          strokeWidth="28"
          strokeLinejoin="round"
          transform="translate(3 5)"
        />
        <use href={`#${id}`} fill="#fff" stroke="#fff" strokeWidth="28" strokeLinejoin="round" />
        <use href={`#${id}`} fill="#FF5A87" stroke="#FF5A87" strokeWidth="6" strokeLinejoin="round" />
        {showFace && (
          <g
            transform="translate(-2 -6)"
            fill="none"
            stroke="#14123A"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <FaceStrokes face={activeFace} />
          </g>
        )}
      </>
    );
  };

  const svgElement = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        transform: `rotate(${tilt}deg)`,
        ['--tilt-hover' as string]: `${tilt + (tilt >= 0 ? -4 : 4)}deg`,
      }}
      className={`block shrink-0 ${onClick ? 'sticker-pop' : ''} ${className}`}
    >
      {renderShape()}
    </svg>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label ?? `Say hello to ${character}`}
        className="inline-flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer rounded-full focus-visible:outline-3 focus-visible:outline-[#4D8DFF]"
      >
        {svgElement}
      </button>
    );
  }

  return svgElement;
};
