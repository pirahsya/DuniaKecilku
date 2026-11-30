interface HabitatSvgProps {
  className?: string;
}

export function FlowerClueIllustration({
  className = 'w-32 h-28 sm:w-40 sm:h-32',
}: HabitatSvgProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={`${className} drop-shadow-sm`}
      role="img"
      aria-label="Ilustrasi bunga mekar"
    >
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#FDF2F8" stroke="#F472B6" strokeWidth="4" />
      <path d="M90 132 V78" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="72" cy="108" rx="16" ry="8" transform="rotate(-25 72 108)" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
      <ellipse cx="108" cy="108" rx="16" ry="8" transform="rotate(25 108 108)" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
      <circle cx="90" cy="40" r="17" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
      <circle cx="114" cy="56" r="17" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
      <circle cx="104" cy="82" r="17" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
      <circle cx="76" cy="82" r="17" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
      <circle cx="66" cy="56" r="17" fill="#FB7185" stroke="#BE123C" strokeWidth="3" />
      <circle cx="90" cy="62" r="16" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
    </svg>
  );
}

export function LeafClueIllustration({
  className = 'w-32 h-28 sm:w-40 sm:h-32',
}: HabitatSvgProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={`${className} drop-shadow-sm`}
      role="img"
      aria-label="Ilustrasi daun hijau"
    >
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#ECFCCB" stroke="#84CC16" strokeWidth="4" />
      <path
        d="M36 92 C44 36 128 30 148 64 C136 70 138 84 148 88 C126 118 52 122 36 92 Z"
        fill="#4ADE80"
        stroke="#15803D"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path d="M38 92 Q90 76 136 76" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
      <path d="M74 84 L86 64 M98 80 L110 64 M84 84 L96 100" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function SoilClueIllustration({
  className = 'w-32 h-28 sm:w-40 sm:h-32',
}: HabitatSvgProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={`${className} drop-shadow-sm`}
      role="img"
      aria-label="Ilustrasi tanah dan jejak berbaris"
    >
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
      <path d="M20 116 Q90 54 160 116 Z" fill="#D97706" stroke="#78350F" strokeWidth="4" strokeLinejoin="round" />
      <path d="M76 116 C76 92 104 92 104 116 Z" fill="#451A03" />
      <circle cx="42" cy="124" r="5" fill="#92400E" />
      <circle cx="58" cy="126" r="5" fill="#92400E" />
      <circle cx="122" cy="126" r="5" fill="#92400E" />
      <circle cx="138" cy="124" r="5" fill="#92400E" />
    </svg>
  );
}

export function GoldMedalIllustration({
  className = 'w-24 h-24 sm:w-28 sm:h-28',
}: HabitatSvgProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={`${className} anim-float drop-shadow-md`}
      role="img"
      aria-label="Medali bintang penutup sesi"
    >
      <path d="M46 84 L32 130 L56 118 L70 132 L70 84 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M94 84 L108 130 L84 118 L70 132 L70 84 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="70" cy="56" r="40" fill="#FACC15" stroke="#B45309" strokeWidth="5" />
      <circle cx="70" cy="56" r="30" fill="#FEF08A" stroke="#D97706" strokeWidth="3" />
      <path
        d="M70 33 L76 47 L92 49 L80 59 L83 75 L70 67 L57 75 L60 59 L48 49 L64 47 Z"
        fill="#F59E0B"
        stroke="#92400E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
