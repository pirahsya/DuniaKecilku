interface SvgProps {
  className?: string;
}

export function CultureThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: SvgProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#FFF1F2" />
      <path d="M8 96 H172 V122 H8 Z" fill="#86EFAC" />
      {/* Atap rumah adat mini */}
      <path d="M30 66 Q58 34 86 66 L76 74 H40 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" />
      <rect x="44" y="74" width="28" height="24" fill="#FEF3C7" stroke="#78350F" strokeWidth="2.5" />
      {/* Angklung mini */}
      <rect x="108" y="40" width="40" height="54" rx="6" fill="none" stroke="#92400E" strokeWidth="3.5" />
      <rect x="116" y="46" width="8" height="42" rx="3" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
      <rect x="132" y="54" width="8" height="34" rx="3" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
    </svg>
  );
}

export function CultureDiversityIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi keberagaman pulau dan budaya Indonesia">
      {/* Pita merah putih ceria */}
      <rect x="28" y="34" width="184" height="24" rx="12" fill="#F43F5E" stroke="#881337" strokeWidth="3.5" />
      <rect x="28" y="54" width="184" height="22" rx="10" fill="#FFFFFF" stroke="#881337" strokeWidth="3.5" />
      {/* Pulau-pulau hijau Nusantara */}
      <ellipse cx="64" cy="126" rx="26" ry="14" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
      <ellipse cx="118" cy="136" rx="30" ry="13" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
      <ellipse cx="144" cy="108" rx="20" ry="14" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
      <ellipse cx="186" cy="126" rx="22" ry="15" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
      {/* Ombak biru lembut */}
      <path d="M36 164 Q76 154 116 164 T196 164" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function CultureClothingIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi pakaian tradisional batik dan kebaya">
      {/* Baju adat bermotif */}
      <path
        d="M84 48 L50 74 L68 96 L84 84 V160 H156 V84 L172 96 L190 74 L156 48 Q120 64 84 48 Z"
        fill="#EC4899"
        stroke="#831843"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Motif batik lingkaran emas */}
      <circle cx="106" cy="96" r="8" fill="#FDE047" />
      <circle cx="134" cy="96" r="8" fill="#FDE047" />
      <circle cx="120" cy="120" r="9" fill="#FDE047" />
      <circle cx="104" cy="140" r="7" fill="#FDE047" />
      <circle cx="136" cy="140" r="7" fill="#FDE047" />
      {/* Hiasan mahkota/udeng kecil */}
      <path d="M96 36 Q120 18 144 36 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3.5" />
    </svg>
  );
}

export function CultureHouseIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi rumah adat Nusantara">
      <path d="M24 168 H216" stroke="#22C55E" strokeWidth="10" strokeLinecap="round" />
      {/* Atap melengkung khas rumah adat */}
      <path
        d="M36 92 Q78 36 120 74 Q162 36 204 92 L182 104 H58 Z"
        fill="#D97706"
        stroke="#78350F"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <rect x="66" y="104" width="108" height="58" rx="6" fill="#FEF3C7" stroke="#78350F" strokeWidth="4" />
      <rect x="108" y="122" width="24" height="40" rx="4" fill="#92400E" />
      <rect x="78" y="118" width="18" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
      <rect x="144" y="118" width="18" height="18" rx="3" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
    </svg>
  );
}

export function CultureMusicIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi alat musik tradisional angklung">
      {/* Rangka bambu angklung */}
      <rect x="66" y="42" width="108" height="122" rx="10" fill="none" stroke="#92400E" strokeWidth="7" />
      <line x1="66" y1="74" x2="174" y2="74" stroke="#92400E" strokeWidth="6" />
      {/* Tabung bambu bernada */}
      <rect x="86" y="54" width="22" height="106" rx="8" fill="#FDE047" stroke="#B45309" strokeWidth="3.5" />
      <rect x="128" y="68" width="22" height="92" rx="8" fill="#FACC15" stroke="#B45309" strokeWidth="3.5" />
      {/* Not musik ceria */}
      <circle cx="44" cy="64" r="7" fill="#EC4899" />
      <path d="M51 64 V40 L64 36" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
      <circle cx="192" cy="54" r="7" fill="#38BDF8" />
      <path d="M199 54 V30 L212 26" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function CultureFoodIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi makanan khas daerah Indonesia">
      {/* Piring sajian dengan daun pisang */}
      <ellipse cx="120" cy="130" rx="80" ry="38" fill="#FFFFFF" stroke="#D97706" strokeWidth="4.5" />
      <ellipse cx="120" cy="128" rx="64" ry="26" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
      {/* Tumpeng / nasi kuning & lauk sate mini */}
      <polygon points="120,66 94,124 146,124" fill="#FACC15" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="82" cy="126" r="12" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
      <circle cx="158" cy="126" r="12" fill="#F43F5E" stroke="#881337" strokeWidth="3" />
    </svg>
  );
}

export function CultureRespectIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi anak saling menghargai perbedaan budaya">
      <circle cx="84" cy="76" r="26" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <path d="M58 68 Q84 36 110 68 Z" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
      <circle cx="76" cy="76" r="3" fill="#451A03" />
      <circle cx="92" cy="76" r="3" fill="#451A03" />
      <path d="M78 86 Q84 92 90 86" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 154 C58 112 110 112 112 154 Z" fill="#F43F5E" stroke="#881337" strokeWidth="4" />

      <circle cx="156" cy="76" r="26" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <rect x="134" y="46" width="44" height="16" rx="8" fill="#1E293B" />
      <circle cx="148" cy="76" r="3" fill="#292524" />
      <circle cx="164" cy="76" r="3" fill="#292524" />
      <path d="M150 86 Q156 92 162 86" fill="none" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
      <path d="M128 154 C130 112 182 112 184 154 Z" fill="#10B981" stroke="#065F46" strokeWidth="4" />
    </svg>
  );
}

export function CultureRealWorldBanner({
  className = 'w-full max-w-xl h-auto',
}: SvgProps) {
  return (
    <svg
      viewBox="0 0 560 200"
      className={`${className} rounded-3xl border-4 border-rose-400 bg-rose-50 shadow-md`}
      role="img"
      aria-label="Ilustrasi mengenal pakaian, musik, dan budaya bersama keluarga atau guru"
    >
      <rect width="560" height="200" fill="#FFF1F2" />
      <path d="M0 150 H560 V200 H0 Z" fill="#FDE68A" />
      <path d="M84 92 Q122 46 160 92 L146 102 H98 Z" fill="#D97706" stroke="#78350F" strokeWidth="4" />
      <rect x="102" y="102" width="40" height="48" fill="#FEF3C7" stroke="#78350F" strokeWidth="3.5" />
      <rect x="248" y="64" width="64" height="82" rx="10" fill="none" stroke="#92400E" strokeWidth="5" />
      <rect x="262" y="72" width="14" height="68" rx="5" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
      <rect x="284" y="82" width="14" height="58" rx="5" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
      <ellipse cx="430" cy="134" rx="56" ry="22" fill="#FFFFFF" stroke="#D97706" strokeWidth="4" />
      <polygon points="430,86 410,128 450,128" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
    </svg>
  );
}

export function CultureStepBatikIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FCE7F3" />
      <rect x="30" y="24" width="60" height="52" rx="10" fill="#EC4899" stroke="#831843" strokeWidth="3" />
      <circle cx="48" cy="42" r="6" fill="#FDE047" />
      <circle cx="72" cy="42" r="6" fill="#FDE047" />
      <circle cx="60" cy="58" r="6" fill="#FDE047" />
    </svg>
  );
}

export function CultureStepClapIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#E0F2FE" />
      <circle cx="44" cy="46" r="10" fill="#38BDF8" />
      <path d="M54 46 V24 L68 20" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
      <circle cx="76" cy="64" r="10" fill="#F43F5E" />
      <path d="M86 64 V42 L98 38" fill="none" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function CultureStepFoodIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FEF3C7" />
      <ellipse cx="60" cy="64" rx="34" ry="16" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
      <polygon points="60,30 46,60 74,60" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
    </svg>
  );
}

export function CultureStepSmileIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#DCFCE7" />
      <circle cx="60" cy="50" r="24" fill="#FDE047" stroke="#B45309" strokeWidth="3" />
      <circle cx="52" cy="46" r="3" fill="#451A03" />
      <circle cx="68" cy="46" r="3" fill="#451A03" />
      <path d="M50 58 Q60 66 70 58" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ClueMapIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi peta Nusantara">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
      <ellipse cx="52" cy="76" rx="20" ry="12" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
      <ellipse cx="94" cy="92" rx="26" ry="11" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
      <ellipse cx="128" cy="66" rx="20" ry="12" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
    </svg>
  );
}

export function ClueBambooIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi tabung bambu bernada">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#EFF6FF" stroke="#38BDF8" strokeWidth="4" />
      <rect x="54" y="34" width="72" height="82" rx="8" fill="none" stroke="#92400E" strokeWidth="4.5" />
      <rect x="68" y="42" width="14" height="68" rx="5" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
      <rect x="96" y="52" width="14" height="58" rx="5" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
    </svg>
  );
}

export function ClueDishIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi piring sajian daerah">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#FFF7ED" stroke="#FB923C" strokeWidth="4" />
      <ellipse cx="90" cy="94" rx="54" ry="24" fill="#FFFFFF" stroke="#D97706" strokeWidth="4" />
      <polygon points="90,46 68,90 112,90" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
    </svg>
  );
}
