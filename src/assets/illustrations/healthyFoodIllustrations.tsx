interface SvgProps {
  className?: string;
}

export function FoodBalancedPlateIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi piring makanan sehat bergizi seimbang">
      <circle cx="120" cy="102" r="76" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="5" />
      <circle cx="120" cy="102" r="60" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="2" />
      {/* Nasi putih */}
      <circle cx="92" cy="116" r="24" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
      {/* Lauk sehat */}
      <ellipse cx="146" cy="116" rx="22" ry="16" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
      {/* Sayur & buah */}
      <circle cx="100" cy="74" r="18" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
      <circle cx="144" cy="76" r="16" fill="#F43F5E" stroke="#881337" strokeWidth="3" />
    </svg>
  );
}

export function FoodFruitsVeggiesIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi buah apel dan sayur wortel">
      {/* Apel merah */}
      <circle cx="84" cy="114" r="38" fill="#F43F5E" stroke="#881337" strokeWidth="4.5" />
      <path d="M84 76 Q88 56 98 56" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="102" cy="64" rx="14" ry="7" transform="rotate(-20 102 64)" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
      <circle cx="72" cy="110" r="4" fill="#451A03" />
      <circle cx="96" cy="110" r="4" fill="#451A03" />
      <path d="M76 122 Q84 129 92 122" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      {/* Wortel */}
      <path d="M144 74 L182 86 L154 156 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M164 78 L158 52 M168 78 L182 54" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function FoodSourcesIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi sumber makanan dari kebun dan susu serta telur">
      {/* Kotak susu */}
      <rect x="44" y="76" width="54" height="78" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
      <polygon points="44,76 71,52 98,76" fill="#38BDF8" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
      {/* Telur */}
      <ellipse cx="132" cy="130" rx="22" ry="28" fill="#FEF3C7" stroke="#B45309" strokeWidth="4" />
      {/* Tumbuhan hijau */}
      <rect x="172" y="106" width="12" height="48" fill="#15803D" />
      <circle cx="178" cy="86" r="24" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />
    </svg>
  );
}

export function FoodHealthyHabitIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi kebiasaan makan teratur dan minum air putih">
      {/* Gelas air putih bening ceria */}
      <path d="M76 58 H164 L152 160 H88 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M84 92 Q120 84 156 92 L150 154 H90 Z" fill="#38BDF8" opacity="0.8" />
      <circle cx="108" cy="118" r="4" fill="#0F172A" />
      <circle cx="132" cy="118" r="4" fill="#0F172A" />
      <path d="M112 128 Q120 135 128 128" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function FoodWashHandsIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi mencuci tangan dan buah sebelum makan">
      <path d="M90 48 V70" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
      <circle cx="90" cy="86" r="8" fill="#38BDF8" />
      <circle cx="110" cy="96" r="6" fill="#38BDF8" />
      {/* Buah apel dibilas bersih */}
      <circle cx="136" cy="126" r="30" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />
      <circle cx="74" cy="126" r="24" fill="#F472B6" stroke="#9D174D" strokeWidth="4" />
      <circle cx="164" cy="84" r="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
    </svg>
  );
}

export function FoodRealWorldBanner({
  className = 'w-full max-w-xl h-auto',
}: SvgProps) {
  return (
    <svg
      viewBox="0 0 560 200"
      className={`${className} rounded-3xl border-4 border-pink-400 bg-pink-50 shadow-md`}
      role="img"
      aria-label="Ilustrasi memilih buah dan sayur sehat bersama pendamping"
    >
      <rect width="560" height="200" fill="#FCE7F3" />
      <path d="M0 148 H560 V200 H0 Z" fill="#FDE68A" />
      <circle cx="160" cy="110" r="34" fill="#F43F5E" stroke="#881337" strokeWidth="4" />
      <path d="M240 78 L278 90 L250 152 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="4" strokeLinejoin="round" />
      <path d="M350 74 H420 L410 154 H360 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
      <path d="M356 104 H414 L408 148 H362 Z" fill="#38BDF8" />
    </svg>
  );
}

export function FoodStepWashIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#E0F2FE" />
      <rect x="34" y="48" width="52" height="28" rx="14" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
      <circle cx="52" cy="30" r="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
      <circle cx="72" cy="34" r="7" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
    </svg>
  );
}

export function FoodStepColorIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#ECFCCB" />
      <circle cx="42" cy="54" r="16" fill="#F43F5E" stroke="#881337" strokeWidth="3" />
      <circle cx="78" cy="54" r="16" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
    </svg>
  );
}

export function FoodStepRinseIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#CCFBF1" />
      <circle cx="60" cy="58" r="20" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
      <circle cx="50" cy="28" r="6" fill="#38BDF8" />
      <circle cx="70" cy="28" r="6" fill="#38BDF8" />
    </svg>
  );
}

export function FoodStepWaterIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#E0F2FE" />
      <path d="M40 24 H80 L74 78 H46 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
      <path d="M44 44 H76 L72 74 H48 Z" fill="#38BDF8" />
    </svg>
  );
}

export function ClueSoapWaterIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi mencuci tangan sebelum makan">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="4" />
      <rect x="46" y="72" width="88" height="40" rx="20" fill="#F472B6" stroke="#9D174D" strokeWidth="4" />
      <circle cx="68" cy="46" r="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
      <circle cx="104" cy="42" r="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
    </svg>
  );
}

export function ClueWaterGlassIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi segelas air putih">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#EFF6FF" stroke="#38BDF8" strokeWidth="4" />
      <path d="M62 38 H118 L110 116 H70 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
      <path d="M67 64 H113 L107 111 H73 Z" fill="#38BDF8" />
    </svg>
  );
}

export function ClueGardenFarmIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi kebun sayur dan sumber makanan">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#ECFCCB" stroke="#84CC16" strokeWidth="4" />
      <rect x="42" y="54" width="38" height="58" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
      <circle cx="118" cy="68" r="22" fill="#4ADE80" stroke="#15803D" strokeWidth="3.5" />
      <rect x="113" y="88" width="10" height="24" fill="#92400E" />
    </svg>
  );
}
