import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonTone = 'amber' | 'emerald' | 'sky' | 'rose' | 'neutral';

interface ChunkyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  children: ReactNode;
}

const TONE_CLASSES: Record<ButtonTone, string> = {
  amber: 'bg-amber-400 text-amber-950 border-white shadow-amber-3d',
  emerald: 'bg-emerald-600 text-white border-white shadow-emerald-3d',
  sky: 'bg-sky-600 text-white border-white shadow-sky-3d',
  rose: 'bg-rose-600 text-white border-white shadow-rose-3d',
  neutral: 'bg-white text-amber-950 border-amber-300 shadow-card-soft',
};

export function ChunkyButton({
  tone = 'amber',
  type = 'button',
  className = '',
  children,
  ...rest
}: ChunkyButtonProps) {
  return (
    <button
      type={type}
      className={`btn-chunky inline-flex items-center justify-center rounded-full border-4 font-bold disabled:opacity-50 disabled:cursor-not-allowed ${TONE_CLASSES[tone]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
