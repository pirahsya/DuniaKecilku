import type { CSSProperties } from 'react';

interface ConfettiPiece {
  leftPct: number;
  sizePx: number;
  durationSec: number;
  color: string;
  isStar: boolean;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { leftPct: 8, sizePx: 18, durationSec: 1.7, color: '#F43F5E', isStar: true },
  { leftPct: 15, sizePx: 16, durationSec: 2.1, color: '#FACC15', isStar: false },
  { leftPct: 24, sizePx: 20, durationSec: 1.9, color: '#4ADE80', isStar: true },
  { leftPct: 33, sizePx: 15, durationSec: 2.3, color: '#38BDF8', isStar: false },
  { leftPct: 42, sizePx: 22, durationSec: 1.8, color: '#A855F7', isStar: true },
  { leftPct: 51, sizePx: 17, durationSec: 2.0, color: '#FB923C', isStar: false },
  { leftPct: 60, sizePx: 19, durationSec: 1.75, color: '#F43F5E', isStar: true },
  { leftPct: 68, sizePx: 16, durationSec: 2.2, color: '#4ADE80', isStar: false },
  { leftPct: 77, sizePx: 21, durationSec: 1.85, color: '#FACC15', isStar: true },
  { leftPct: 86, sizePx: 18, durationSec: 2.1, color: '#38BDF8', isStar: false },
  { leftPct: 92, sizePx: 16, durationSec: 1.95, color: '#A855F7', isStar: true },
];

interface ConfettiBurstProps {
  active: boolean;
}

export function ConfettiBurst({ active }: ConfettiBurstProps) {
  if (!active) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      aria-hidden="true"
    >
      {CONFETTI_PIECES.map((piece, idx) => {
        const style: CSSProperties & { '--confetti-duration': string } = {
          left: `${piece.leftPct}%`,
          top: '-24px',
          width: `${piece.sizePx}px`,
          height: `${piece.sizePx}px`,
          '--confetti-duration': `${piece.durationSec}s`,
        };
        return (
          <div key={idx} className="absolute anim-confetti" style={style}>
            {piece.isStar ? (
              <svg viewBox="0 0 24 24" fill={piece.color}>
                <path d="M12 2 L14.8 8.8 L22 9.3 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.3 L9.2 8.8 Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" fill={piece.color} />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
