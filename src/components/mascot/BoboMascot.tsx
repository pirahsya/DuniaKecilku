export type BoboMood = 'normal' | 'happy' | 'excited' | 'encourage' | 'explorer';

interface BoboMascotProps {
  mood?: BoboMood;
  sizeClass?: string;
}

const MOOD_LABEL: Record<BoboMood, string> = {
  normal: 'Bobo siap menemani',
  happy: 'Bobo tersenyum',
  excited: 'Bobo bergembira',
  encourage: 'Bobo menyemangati',
  explorer: 'Bobo menjelajah',
};

/**
 * Placeholder komponen maskot Bobo untuk tahap fondasi.
 * Ilustrasi vektor final disiapkan terpisah sesuai panduan desain Figma.
 */
export function BoboMascot({
  mood = 'normal',
  sizeClass = 'w-28 h-28 sm:w-36 sm:h-36',
}: BoboMascotProps) {
  return (
    <div
      className={`${sizeClass} rounded-full bg-amber-100 border-4 border-amber-300 shadow-card-soft flex flex-col items-center justify-center p-2 text-center select-none`}
      role="img"
      aria-label={MOOD_LABEL[mood]}
    >
      <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20" aria-hidden="true">
        <circle cx="34" cy="32" r="14" fill="#D99B66" stroke="#5C3317" strokeWidth="3.5" />
        <circle cx="86" cy="32" r="14" fill="#D99B66" stroke="#5C3317" strokeWidth="3.5" />
        <circle cx="60" cy="64" r="34" fill="#D99B66" stroke="#5C3317" strokeWidth="3.5" />
        <ellipse cx="60" cy="74" rx="16" ry="12" fill="#FEF3C7" />
        <ellipse cx="60" cy="69" rx="6" ry="4.5" fill="#5C3317" />
        <circle cx="47" cy="58" r="4" fill="#3B1D0A" />
        <circle cx="73" cy="58" r="4" fill="#3B1D0A" />
        <path
          d="M52 78 Q60 85 68 78"
          fill="none"
          stroke="#3B1D0A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M36 93 Q60 104 84 93"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[11px] font-bold text-amber-900 leading-tight">
        Bobo ({mood})
      </span>
    </div>
  );
}
