interface SvgProps {
  className?: string;
}

export function SocialEnvPreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: SvgProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#E0F2FE" />
      <path d="M8 94 H172 V122 H8 Z" fill="#86EFAC" />
      <rect x="28" y="56" width="54" height="42" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
      <polygon points="22,60 55,32 88,60" fill="#FB7185" stroke="#9F1239" strokeWidth="3" strokeLinejoin="round" />
      <rect x="48" y="74" width="14" height="24" rx="4" fill="#F59E0B" />
      {/* Kucing ramah di kanan */}
      <polygon points="112,72 118,56 126,70" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
      <polygon points="138,70 146,56 152,72" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
      <circle cx="132" cy="82" r="18" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
      <circle cx="126" cy="80" r="2.5" fill="#451A03" />
      <circle cx="138" cy="80" r="2.5" fill="#451A03" />
      <path d="M128 87 Q132 91 136 87" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function SocialHomeSchoolIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi rumah dan sekolah">
      <path d="M16 164 H224" stroke="#22C55E" strokeWidth="10" strokeLinecap="round" />
      {/* Rumah */}
      <rect x="26" y="88" width="84" height="72" rx="8" fill="#FEF3C7" stroke="#92400E" strokeWidth="4" />
      <polygon points="18,92 68,48 118,92" fill="#FB7185" stroke="#9F1239" strokeWidth="4" strokeLinejoin="round" />
      <rect x="58" y="122" width="22" height="38" rx="4" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
      {/* Sekolah */}
      <rect x="128" y="78" width="88" height="82" rx="8" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="4" />
      <polygon points="122,80 172,42 222,80" fill="#38BDF8" stroke="#0369A1" strokeWidth="4" strokeLinejoin="round" />
      <rect x="160" y="120" width="24" height="40" rx="4" fill="#1D4ED8" />
      <circle cx="172" cy="64" r="9" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
    </svg>
  );
}

export function SocialFacilitiesIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi taman bermain dan tempat sampah">
      <path d="M16 166 H224" stroke="#4ADE80" strokeWidth="12" strokeLinecap="round" />
      {/* Bangku taman */}
      <rect x="34" y="114" width="86" height="14" rx="5" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" />
      <rect x="42" y="128" width="10" height="34" fill="#78350F" />
      <rect x="102" y="128" width="10" height="34" fill="#78350F" />
      {/* Tempat sampah bersih */}
      <rect x="150" y="92" width="50" height="68" rx="10" fill="#22C55E" stroke="#14532D" strokeWidth="4" />
      <rect x="144" y="80" width="62" height="14" rx="6" fill="#4ADE80" stroke="#14532D" strokeWidth="4" />
      <circle cx="175" cy="126" r="11" fill="#FFFFFF" />
      {/* Pohon taman */}
      <rect x="68" y="64" width="14" height="50" fill="#92400E" />
      <circle cx="75" cy="52" r="28" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />
    </svg>
  );
}

export function SocialGoodBehaviorIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi perilaku baik membuang sampah pada tempatnya dan antre tertib">
      {/* Tempat sampah hijau */}
      <rect x="144" y="98" width="54" height="66" rx="10" fill="#10B981" stroke="#065F46" strokeWidth="4" />
      <rect x="138" y="86" width="66" height="14" rx="6" fill="#34D399" stroke="#065F46" strokeWidth="4" />
      {/* Anak membuang sampah */}
      <circle cx="78" cy="70" r="26" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <path d="M52 64 Q78 36 104 64 Z" fill="#451A03" />
      <circle cx="70" cy="70" r="3" fill="#451A03" />
      <circle cx="86" cy="70" r="3" fill="#451A03" />
      <path d="M72 80 Q78 86 84 80" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M54 156 C56 106 100 106 102 156 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="4" />
      <path d="M100 116 L136 96" stroke="#FDBA74" strokeWidth="11" strokeLinecap="round" />
      <circle cx="144" cy="72" r="8" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
    </svg>
  );
}

export function SocialAnimalsAroundIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi hewan di sekitar seperti kucing dan burung">
      {/* Kucing oranye */}
      <polygon points="48,88 58,56 76,80" fill="#FB923C" stroke="#7C2D12" strokeWidth="3.5" />
      <polygon points="104,80 122,56 132,88" fill="#FB923C" stroke="#7C2D12" strokeWidth="3.5" />
      <circle cx="90" cy="108" r="36" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <circle cx="78" cy="104" r="4" fill="#451A03" />
      <circle cx="102" cy="104" r="4" fill="#451A03" />
      <path d="M84 116 Q90 122 96 116" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      {/* Burung biru ramah */}
      <circle cx="176" cy="88" r="24" fill="#38BDF8" stroke="#0369A1" strokeWidth="4" />
      <polygon points="198,86 214,92 198,98" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="184" cy="82" r="3.5" fill="#0F172A" />
      <ellipse cx="164" cy="92" rx="12" ry="8" fill="#BAE6FD" />
    </svg>
  );
}

export function SocialCareAnimalsIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi menyayangi hewan dengan aman">
      {/* Mangkuk makan hewan */}
      <path d="M46 146 H124 L112 168 H58 Z" fill="#F43F5E" stroke="#881337" strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="85" cy="144" rx="28" ry="8" fill="#FDE047" />
      {/* Kucing senang dari jarak aman */}
      <polygon points="130,86 138,62 152,80" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <polygon points="176,80 190,62 198,86" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <circle cx="164" cy="108" r="32" fill="#FED7AA" stroke="#7C2D12" strokeWidth="4" />
      <path d="M150 104 Q155 98 160 104" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M168 104 Q173 98 178 104" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M158 118 Q164 124 170 118" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      {/* Hati kasih sayang */}
      <path
        d="M90 56 C84 44 68 46 70 59 C72 69 90 78 90 78 C90 78 108 69 110 59 C112 46 96 44 90 56 Z"
        fill="#FB7185"
        stroke="#BE123C"
        strokeWidth="3"
      />
    </svg>
  );
}

export function SocialRealWorldBanner({
  className = 'w-full max-w-xl h-auto',
}: SvgProps) {
  return (
    <svg
      viewBox="0 0 560 200"
      className={`${className} rounded-3xl border-4 border-sky-400 bg-sky-100 shadow-md`}
      role="img"
      aria-label="Ilustrasi kegiatan menjaga kebersihan dan menyayangi lingkungan sekitar"
    >
      <rect width="560" height="200" fill="#E0F2FE" />
      <path d="M0 144 H560 V200 H0 Z" fill="#86EFAC" />
      <rect x="64" y="88" width="90" height="68" rx="8" fill="#FEF3C7" stroke="#92400E" strokeWidth="4" />
      <polygon points="52,92 109,50 166,92" fill="#FB7185" stroke="#9F1239" strokeWidth="4" strokeLinejoin="round" />
      <rect x="255" y="102" width="46" height="58" rx="8" fill="#22C55E" stroke="#14532D" strokeWidth="4" />
      <circle cx="430" cy="118" r="26" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <polygon points="406,96 416,74 426,92" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
      <polygon points="434,92 444,74 454,96" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
      <circle cx="422" cy="116" r="3" fill="#451A03" />
      <circle cx="438" cy="116" r="3" fill="#451A03" />
    </svg>
  );
}

export function SocialStepLookAroundIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#E0F2FE" />
      <rect x="30" y="46" width="60" height="36" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="3" />
      <polygon points="22,48 60,20 98,48" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
    </svg>
  );
}

export function SocialStepTrashIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#DCFCE7" />
      <rect x="40" y="34" width="40" height="48" rx="8" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
      <rect x="35" y="26" width="50" height="10" rx="4" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
    </svg>
  );
}

export function SocialStepAnimalSafeIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FEF3C7" />
      <circle cx="60" cy="56" r="20" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
      <polygon points="42,40 48,24 56,38" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
      <polygon points="64,38 72,24 78,40" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.5" />
      <circle cx="54" cy="54" r="2.5" fill="#451A03" />
      <circle cx="66" cy="54" r="2.5" fill="#451A03" />
    </svg>
  );
}

export function SocialStepPoliteIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FCE7F3" />
      <circle cx="60" cy="50" r="24" fill="#FDE047" stroke="#B45309" strokeWidth="3" />
      <circle cx="52" cy="46" r="3" fill="#451A03" />
      <circle cx="68" cy="46" r="3" fill="#451A03" />
      <path d="M50 57 Q60 66 70 57" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ClueTrashIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi tempat sampah taman">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
      <rect x="64" y="54" width="52" height="68" rx="10" fill="#22C55E" stroke="#14532D" strokeWidth="4" />
      <rect x="58" y="42" width="64" height="14" rx="6" fill="#4ADE80" stroke="#14532D" strokeWidth="4" />
      <circle cx="90" cy="88" r="11" fill="#FFFFFF" />
    </svg>
  );
}

export function ClueCatIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi kucing kecil">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#FFF7ED" stroke="#FB923C" strokeWidth="4" />
      <polygon points="56,64 66,38 80,58" fill="#FB923C" stroke="#7C2D12" strokeWidth="3.5" />
      <polygon points="100,58 114,38 124,64" fill="#FB923C" stroke="#7C2D12" strokeWidth="3.5" />
      <circle cx="90" cy="84" r="32" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <circle cx="80" cy="80" r="3.5" fill="#451A03" />
      <circle cx="100" cy="80" r="3.5" fill="#451A03" />
      <path d="M84 92 Q90 98 96 92" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function ClueLibraryIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi rak buku umum">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="4" />
      <rect x="44" y="42" width="92" height="78" rx="8" fill="#FEF3C7" stroke="#92400E" strokeWidth="4" />
      <rect x="54" y="54" width="16" height="32" rx="3" fill="#F43F5E" />
      <rect x="74" y="54" width="16" height="32" rx="3" fill="#38BDF8" />
      <rect x="94" y="54" width="16" height="32" rx="3" fill="#4ADE80" />
      <line x1="46" y1="88" x2="134" y2="88" stroke="#92400E" strokeWidth="4" />
    </svg>
  );
}
