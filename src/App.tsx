import React, { useState } from 'react';
import {
  BracketsSvg,
  CodeWindowSvg,
  CommitGraphSvg,
  DevYantraLockup,
  GearSvg,
  KeycapsSvg,
  LaptopSvg,
  RocketSvg,
  SignalSvg,
  SquiggleSvg,
  TerminalSvg,
  ZigzagSvg,
} from './components/BrandElements';
import { CharacterId, CharacterSticker, FaceId } from './components/Characters';

const FACES: FaceId[] = ['happy', 'wow', 'wink', 'sleepy'];

export default function App() {
  const [faceStep, setFaceStep] = useState(0);
  const [activeSticker, setActiveSticker] = useState<CharacterId | null>(null);

  const cycleFace = (id: CharacterId) => {
    setActiveSticker(id);
    setFaceStep((prev) => (prev + 1) % FACES.length);
  };

  const getFace = (id: CharacterId, fallback: FaceId): FaceId =>
    activeSticker === id ? FACES[faceStep] : fallback;

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#14123A] relative overflow-hidden flex flex-col justify-between">
      {/* Bleeding background pastel blobs & corner shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[360px] h-[360px] md:w-[540px] md:h-[540px] rounded-full bg-[#FFEDC6]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[300px] h-[300px] md:w-[440px] md:h-[440px] rounded-full bg-[#CFE0FF]/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-16 -right-20 w-44 h-44 rounded-full bg-[#FF5A87]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute -bottom-10 right-24 w-28 h-28 bg-[#FFC53D] rounded-tl-[8px] rounded-tr-[100%] rounded-br-[8px] rounded-bl-[8px]"
      />

      {/* Top Lockup */}
      <header className="relative z-10 max-w-[1240px] w-full mx-auto px-6 md:px-10 pt-7 pb-3 flex items-center justify-between">
        <DevYantraLockup />
        <div className="dy-dots" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </header>

      {/* Main Single-Viewport Canvas */}
      <main className="relative z-10 max-w-[1240px] w-full mx-auto px-6 md:px-10 py-6 md:py-8 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left 6 Columns: Coming Soon in 2 Lines + 3 Creative Lines */}
          <div className="lg:col-span-6 relative">
            <SquiggleSvg
              color="#FF5A87"
              className="pointer-events-none w-24 mb-4"
            />

            {/* 1–2 line Coming Soon Headline */}
            <h1 className="text-[clamp(2.6rem,1.5rem+4.2vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#14123A]">
              Something loud is{' '}
              <span className="hl hl--yellow">coming soon.</span>
            </h1>

            {/* 3 creative lines */}
            <div className="mt-6 space-y-2.5 text-lg md:text-[1.2rem] text-[#5B4B8A] leading-[1.55] max-w-[48ch]">
              <p>
                Every great idea starts as <span className="font-bold text-[#EE4A7A]">noise</span>—late-night
                sketches, open tabs, and restless curiosity.
              </p>
              <p>
                We are tuning the gears for{' '}
                <span className="font-semibold text-[#14123A]">developers</span>,{' '}
                <span className="font-semibold text-[#14123A]">students</span>, and{' '}
                <span className="font-semibold text-[#14123A]">companies</span> to build and host side by side.
              </p>
              <p className="font-semibold text-[#14123A]">
                Stay close. The machine wakes up soon.
              </p>
            </div>

            {/* Audience shape trio (Section 7) */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#14123A]">
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 rounded-[28%] bg-[#4D8DFF] shrink-0" aria-hidden="true" />
                <span>Developers</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <polygon
                    points="12,3 22,21 2,21"
                    fill="#3FDC96"
                    stroke="#3FDC96"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Students</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-4 h-4 bg-[#FFC53D] rounded-tl-[2px] rounded-tr-[100%] rounded-br-[2px] rounded-bl-[2px] shrink-0"
                  aria-hidden="true"
                />
                <span>Companies</span>
              </span>
            </div>

            {/* Small playful doodles under the copy */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <KeycapsSvg className="w-44 h-auto" />
              <CommitGraphSvg className="w-40 h-auto hidden sm:block" />
            </div>
          </div>

          {/* Right 6 Columns: Rich DevYantra Doodle & Element Playground */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[450px] flex items-center justify-center">
            {/* Scattered Kit Doodles */}
            <BracketsSvg className="pointer-events-none absolute top-2 left-4 sm:left-10 w-24 sm:w-28" />
            <SignalSvg className="pointer-events-none absolute top-4 right-8 sm:right-14 w-20 sm:w-24" />
            <ZigzagSvg color="#3FDC96" className="pointer-events-none absolute bottom-10 left-2 w-24" />
            <SquiggleSvg color="#4D8DFF" className="pointer-events-none absolute bottom-16 right-2 w-24" />

            {/* Confetti dots */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-20 left-1/3 w-3.5 h-3.5 rounded-full bg-[#FFC53D]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-24 right-1/4 w-4 h-4 rounded-full bg-[#FF5A87]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 w-3 h-3 rounded-[4px] rotate-12 bg-[#4D8DFF]"
            />

            {/* Gears */}
            <GearSvg
              color="#14123A"
              className="pointer-events-none absolute bottom-2 left-16 w-20 h-20 opacity-90"
            />
            <GearSvg
              color="#4D8DFF"
              className="pointer-events-none absolute -bottom-2 left-32 w-14 h-14"
            />

            {/* Layered Element Collage */}
            <div className="relative w-full max-w-[440px] h-[350px] sm:h-[400px] flex items-center justify-center">
              {/* Background Code & Terminal Doodles */}
              <div className="absolute -left-2 sm:left-0 top-14 -rotate-6">
                <CodeWindowSvg className="w-40 sm:w-44 h-auto" />
              </div>
              <div className="absolute right-0 sm:right-2 bottom-10 rotate-6">
                <TerminalSvg className="w-40 sm:w-44 h-auto" />
              </div>

              {/* Center Laptop */}
              <div className="relative z-10">
                <LaptopSvg className="w-[230px] sm:w-[265px] h-auto" />
              </div>

              {/* Rocket Doodle */}
              <div className="absolute right-4 sm:right-8 top-4 rotate-12 z-10">
                <RocketSvg className="w-16 sm:w-20 h-auto" />
              </div>

              {/* Interactive Die-cut Character Stickers */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
                <CharacterSticker
                  character="ping"
                  face={getFace('ping', 'happy')}
                  size={88}
                  tilt={-8}
                  label="Ping sticker"
                  onClick={() => cycleFace('ping')}
                />
              </div>

              <div className="absolute bottom-2 left-6 sm:left-10 z-20">
                <CharacterSticker
                  character="pixel"
                  face={getFace('pixel', 'wink')}
                  size={82}
                  tilt={10}
                  label="Pixel sticker"
                  onClick={() => cycleFace('pixel')}
                />
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 -right-2 sm:right-0 z-20">
                <CharacterSticker
                  character="quad"
                  face={getFace('quad', 'wow')}
                  size={82}
                  tilt={-6}
                  label="Quad sticker"
                  onClick={() => cycleFace('quad')}
                />
              </div>

              <div className="absolute -bottom-2 right-1/3 z-20">
                <CharacterSticker
                  character="delta"
                  face={getFace('delta', 'happy')}
                  size={78}
                  tilt={8}
                  label="Delta sticker"
                  onClick={() => cycleFace('delta')}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Tagline Footer */}
      <footer className="relative z-10 max-w-[1240px] w-full mx-auto px-6 md:px-10 pb-6 pt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="font-[family-name:var(--font-soft)] text-sm font-semibold text-[#5B4B8A] tracking-[0.04em]">
          Build together, ship together.
        </p>
        <p className="text-xs font-medium text-[#5B4B8A]">
          Tap any sticker to switch its mood.
        </p>
      </footer>
    </div>
  );
}
