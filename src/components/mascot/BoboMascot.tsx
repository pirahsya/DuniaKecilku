export type BoboMood = 'normal' | 'happy' | 'excited' | 'encourage' | 'explorer';

interface BoboMascotProps {
  mood?: BoboMood;
  sizeClass?: string;
}

const MOOD_LABEL: Record<BoboMood, string> = {
  normal: 'Bobo siap menemani belajar',
  happy: 'Bobo tersenyum ramah',
  excited: 'Bobo ikut gembira',
  encourage: 'Bobo menyemangati dengan lembut',
  explorer: 'Bobo siap menjelajah',
};

/**
 * Ilustrasi 2D maskot Bobo yang konsisten di seluruh halaman,
 * mengacu pada gaya buku cerita mockup HTML dengan 5 ekspresi.
 */
export function BoboMascot({
  mood = 'normal',
  sizeClass = 'w-28 h-28 sm:w-36 sm:h-36',
}: BoboMascotProps) {
  const isExplorer = mood === 'explorer';
  const isHappy = mood === 'happy' || mood === 'excited';
  const isEncourage = mood === 'encourage';

  return (
    <svg
      viewBox="0 0 220 220"
      className={`${sizeClass} drop-shadow-md overflow-visible select-none`}
      role="img"
      aria-label={MOOD_LABEL[mood]}
    >
      {/* Telinga bulat */}
      <circle cx="64" cy="54" r="22" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <circle cx="64" cy="54" r="11" fill="#FDE68A" />
      <circle cx="156" cy="54" r="22" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <circle cx="156" cy="54" r="11" fill="#FDE68A" />

      {/* Badan & perut krem */}
      <ellipse cx="110" cy="158" rx="48" ry="44" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <ellipse cx="110" cy="162" rx="30" ry="27" fill="#FEF3C7" />

      {/* Kaki */}
      <ellipse cx="82" cy="196" rx="18" ry="12" fill="#C2814C" stroke="#5C3317" strokeWidth="4" />
      <ellipse cx="138" cy="196" rx="18" ry="12" fill="#C2814C" stroke="#5C3317" strokeWidth="4" />

      {/* Tangan kiri (melambai atau memegang kaca pembesar) */}
      {isExplorer ? (
        <g>
          <ellipse
            cx="52"
            cy="144"
            rx="18"
            ry="13"
            transform="rotate(-25 52 144)"
            fill="#D99B66"
            stroke="#5C3317"
            strokeWidth="4"
          />
          <line
            x1="42"
            y1="138"
            x2="26"
            y2="118"
            stroke="#92400E"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="22"
            cy="104"
            r="18"
            fill="#BAE6FD"
            fillOpacity="0.75"
            stroke="#0284C7"
            strokeWidth="5"
          />
          <path
            d="M15 96 Q20 91 27 94"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g className="anim-paw">
          <ellipse
            cx="48"
            cy="130"
            rx="19"
            ry="13"
            transform="rotate(35 48 130)"
            fill="#D99B66"
            stroke="#5C3317"
            strokeWidth="4"
          />
          <circle cx="40" cy="124" r="5" fill="#FDE68A" opacity="0.8" />
        </g>
      )}

      {/* Tangan kanan */}
      <ellipse
        cx="164"
        cy="148"
        rx="18"
        ry="13"
        transform="rotate(28 164 148)"
        fill="#D99B66"
        stroke="#5C3317"
        strokeWidth="4"
      />

      {/* Syal biru ciri khas Bobo */}
      <path
        d="M72 126 Q110 144 148 126 Q142 146 110 149 Q78 146 72 126 Z"
        fill="#38BDF8"
        stroke="#0369A1"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M126 138 L142 156 L124 159 Z"
        fill="#0EA5E9"
        stroke="#0369A1"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="140" r="5" fill="#FDE047" stroke="#0369A1" strokeWidth="2.2" />

      {/* Kepala & moncong */}
      <ellipse cx="110" cy="86" rx="54" ry="46" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <ellipse cx="110" cy="102" rx="24" ry="17" fill="#FEF3C7" />
      <ellipse cx="110" cy="95" rx="9" ry="6.5" fill="#5C3317" />
      <ellipse cx="107" cy="93" rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.7" />

      {/* Pipi merona */}
      <circle cx="72" cy="98" r="8" fill="#FDA4AF" opacity="0.65" />
      <circle cx="148" cy="98" r="8" fill="#FDA4AF" opacity="0.65" />

      {/* Mata sesuai ekspresi */}
      {isHappy ? (
        <>
          <path
            d="M80 86 Q88 75 96 86"
            fill="none"
            stroke="#3B1D0A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M124 86 Q132 75 140 86"
            fill="none"
            stroke="#3B1D0A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="88" cy="84" r="6.5" fill="#3B1D0A" />
          <circle cx="90.5" cy="81.5" r="2.3" fill="#FFFFFF" />
          <circle cx="132" cy="84" r="6.5" fill="#3B1D0A" />
          <circle cx="134.5" cy="81.5" r="2.3" fill="#FFFFFF" />
        </>
      )}

      {/* Mulut sesuai ekspresi */}
      {mood === 'excited' ? (
        <path
          d="M97 104 Q110 124 123 104 Z"
          fill="#FB7185"
          stroke="#3B1D0A"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      ) : isEncourage ? (
        <path
          d="M101 107 Q110 113 119 107"
          fill="none"
          stroke="#3B1D0A"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M100 105 Q110 116 120 105"
          fill="none"
          stroke="#3B1D0A"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      )}

      {/* Topi penjelajah */}
      {isExplorer && (
        <g>
          <ellipse
            cx="110"
            cy="42"
            rx="54"
            ry="12"
            fill="#FDE047"
            stroke="#5C3317"
            strokeWidth="3.5"
          />
          <path
            d="M74 41 C78 14 142 14 146 41 Z"
            fill="#FACC15"
            stroke="#5C3317"
            strokeWidth="3.5"
          />
          <path
            d="M77 36 Q110 43 143 36"
            fill="none"
            stroke="#22C55E"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
