import React from 'react';

interface ChristmasSnowProps {
  enabled: boolean;
}

const FLAKES = [
  { left: '4%', size: 6, dur: '14s', delay: '0s', gold: true },
  { left: '12%', size: 5, dur: '17s', delay: '2s', gold: false },
  { left: '21%', size: 7, dur: '13s', delay: '4s', gold: true },
  { left: '31%', size: 5, dur: '19s', delay: '1s', gold: false },
  { left: '42%', size: 6, dur: '15s', delay: '5s', gold: true },
  { left: '54%', size: 5, dur: '18s', delay: '3s', gold: false },
  { left: '66%', size: 7, dur: '14s', delay: '6s', gold: true },
  { left: '77%', size: 5, dur: '16s', delay: '1.5s', gold: false },
  { left: '87%', size: 6, dur: '15s', delay: '3.5s', gold: true },
  { left: '95%', size: 5, dur: '18s', delay: '5.5s', gold: false },
];

export const ChristmasSnow: React.FC<ChristmasSnowProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={`animate-gentle-snow absolute top-0 rounded-full ${
            f.gold
              ? 'bg-gradient-to-br from-[#FFF3C4] to-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.65)]'
              : 'bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.8)]'
          }`}
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDuration: f.dur,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  );
};
