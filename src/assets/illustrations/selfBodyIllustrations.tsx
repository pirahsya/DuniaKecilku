interface SvgProps {
  className?: string;
}

export function SelfBodyPartsIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi anggota tubuh anak">
      <circle cx="120" cy="54" r="30" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <path d="M90 48 Q120 16 150 48 Q134 34 120 36 Q106 34 90 48 Z" fill="#451A03" />
      <circle cx="109" cy="54" r="3.8" fill="#451A03" />
      <circle cx="131" cy="54" r="3.8" fill="#451A03" />
      <path d="M111 65 Q120 73 129 65" fill="none" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="92" y="86" width="56" height="54" rx="18" fill="#38BDF8" stroke="#0369A1" strokeWidth="4" />
      <path d="M92 98 L62 118" stroke="#FDBA74" strokeWidth="14" strokeLinecap="round" />
      <path d="M148 98 L178 118" stroke="#FDBA74" strokeWidth="14" strokeLinecap="round" />
      <path d="M106 140 V176" stroke="#1E3A8A" strokeWidth="14" strokeLinecap="round" />
      <path d="M134 140 V176" stroke="#1E3A8A" strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="102" cy="182" rx="12" ry="7" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
      <ellipse cx="138" cy="182" rx="12" ry="7" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
    </svg>
  );
}

export function SelfDifferencesIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi dua teman dengan karakteristik berbeda">
      {/* Anak kiri */}
      <circle cx="82" cy="72" r="28" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <path d="M54 66 Q82 34 110 66 Q96 52 82 54 Q68 52 54 66 Z" fill="#451A03" />
      <circle cx="72" cy="72" r="3.5" fill="#451A03" />
      <circle cx="92" cy="72" r="3.5" fill="#451A03" />
      <path d="M74 82 Q82 89 90 82" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M54 146 C56 106 108 106 110 146 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="4" />

      {/* Anak kanan (rambut ikal & warna kulit berbeda) */}
      <circle cx="158" cy="72" r="28" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
      <circle cx="140" cy="48" r="12" fill="#292524" />
      <circle cx="158" cy="42" r="14" fill="#292524" />
      <circle cx="176" cy="48" r="12" fill="#292524" />
      <circle cx="148" cy="72" r="3.5" fill="#292524" />
      <circle cx="168" cy="72" r="3.5" fill="#292524" />
      <path d="M150 82 Q158 89 166 82" fill="none" stroke="#292524" strokeWidth="3" strokeLinecap="round" />
      <path d="M130 146 C132 106 184 106 186 146 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />

      {/* Hati persahabatan di atas */}
      <path
        d="M120 42 C114 30 98 32 100 45 C102 55 120 64 120 64 C120 64 138 55 140 45 C142 32 126 30 120 42 Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="3"
      />
    </svg>
  );
}

export function SelfHygieneIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi menjaga kebersihan tubuh dengan sabun dan sikat gigi">
      <rect x="46" y="88" width="84" height="58" rx="26" fill="#F472B6" stroke="#9D174D" strokeWidth="4" />
      <rect x="64" y="102" width="48" height="28" rx="14" fill="#FBCFE8" />
      <circle cx="152" cy="64" r="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
      <circle cx="182" cy="90" r="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
      <circle cx="144" cy="112" r="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
      {/* Sikat gigi */}
      <rect x="52" y="54" width="82" height="14" rx="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />
      <rect x="108" y="38" width="24" height="16" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
      {/* Kilau bersih */}
      <path d="M188 46 L192 36 L196 46 L206 50 L196 54 L192 64 L188 54 L178 50 Z" fill="#FACC15" />
    </svg>
  );
}

export function SelfBoundaryIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi menjaga batasan tubuh dan meminta bantuan orang dewasa tepercaya">
      {/* Lingkaran perisai aman lembut */}
      <circle cx="120" cy="102" r="76" fill="#FFE4E6" stroke="#F43F5E" strokeWidth="4" strokeDasharray="8 6" />
      {/* Anak memakai pakaian sopan lengkap + tanda tangan stop lembut */}
      <circle cx="100" cy="72" r="24" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <path d="M76 66 Q100 40 124 66 Z" fill="#451A03" />
      <circle cx="92" cy="72" r="3" fill="#451A03" />
      <circle cx="108" cy="72" r="3" fill="#451A03" />
      <path d="M94 82 Q100 86 106 82" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <rect x="78" y="96" width="44" height="48" rx="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />
      {/* Ikon perisai hati di kanan */}
      <path
        d="M164 68 L194 80 V108 C194 126 178 138 164 144 C150 138 134 126 134 108 V80 Z"
        fill="#FFFFFF"
        stroke="#E11D48"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M164 94 C160 86 148 88 150 98 C152 105 164 113 164 113 C164 113 176 105 178 98 C180 88 168 86 164 94 Z"
        fill="#F43F5E"
      />
    </svg>
  );
}

export function SelfIndependenceIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: SvgProps) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Ilustrasi kemandirian anak merapikan barang dan tas sekolah">
      {/* Tas ransel ceria */}
      <rect x="66" y="54" width="108" height="106" rx="28" fill="#A855F7" stroke="#581C87" strokeWidth="4.5" />
      <path d="M96 54 C96 32 144 32 144 54" fill="none" stroke="#581C87" strokeWidth="6" strokeLinecap="round" />
      <rect x="84" y="100" width="72" height="44" rx="14" fill="#FDE047" stroke="#B45309" strokeWidth="3.5" />
      <circle cx="120" cy="116" r="6" fill="#EA580C" />
      {/* Bintang mandiri */}
      <path
        d="M188 42 L193 53 L205 55 L196 63 L198 75 L188 69 L178 75 L180 63 L171 55 L183 53 Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function SelfRealWorldBanner({
  className = 'w-full max-w-xl h-auto',
}: SvgProps) {
  return (
    <svg
      viewBox="0 0 560 200"
      className={`${className} rounded-3xl border-4 border-amber-400 bg-amber-50 shadow-md`}
      role="img"
      aria-label="Ilustrasi anak berlatih kebiasaan baik dan mandiri bersama pendamping"
    >
      <rect width="560" height="200" fill="#FEF3C7" />
      <path d="M0 148 H560 V200 H0 Z" fill="#FDE68A" />
      {/* Wastafel ceria di kiri */}
      <rect x="60" y="110" width="90" height="52" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
      <path d="M105 110 V88 Q105 74 122 76" fill="none" stroke="#0369A1" strokeWidth="7" strokeLinecap="round" />
      <circle cx="124" cy="92" r="6" fill="#38BDF8" />
      {/* Anak tersenyum */}
      <circle cx="270" cy="76" r="30" fill="#FDBA74" stroke="#7C2D12" strokeWidth="4" />
      <path d="M240 70 Q270 38 300 70 Z" fill="#451A03" />
      <circle cx="260" cy="76" r="3.5" fill="#451A03" />
      <circle cx="280" cy="76" r="3.5" fill="#451A03" />
      <path d="M262 88 Q270 94 278 88" fill="none" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M238 158 C240 112 300 112 302 158 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="4" />
      {/* Kotak mainan rapi di kanan */}
      <rect x="390" y="110" width="96" height="54" rx="12" fill="#FB923C" stroke="#9A3412" strokeWidth="4" />
      <circle cx="420" cy="100" r="14" fill="#F43F5E" stroke="#881337" strokeWidth="3" />
      <rect x="444" y="88" width="24" height="22" rx="5" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
    </svg>
  );
}

export function SelfStepBodyIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FEF3C7" />
      <circle cx="60" cy="36" r="18" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
      <circle cx="53" cy="35" r="2.5" fill="#451A03" />
      <circle cx="67" cy="35" r="2.5" fill="#451A03" />
      <path d="M54 43 Q60 48 66 43" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="42" y="56" width="36" height="28" rx="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
    </svg>
  );
}

export function SelfStepWashIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#DCFCE7" />
      <ellipse cx="60" cy="56" rx="28" ry="18" fill="#F472B6" stroke="#9D174D" strokeWidth="3" />
      <circle cx="44" cy="34" r="9" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      <circle cx="64" cy="28" r="7" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      <circle cx="80" cy="38" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
    </svg>
  );
}

export function SelfStepVoiceIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FFE4E6" />
      <path
        d="M60 20 L86 30 V52 C86 68 72 78 60 84 C48 78 34 68 34 52 V30 Z"
        fill="#FFFFFF"
        stroke="#E11D48"
        strokeWidth="3.5"
      />
      <path d="M50 52 L57 59 L72 42" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SelfStepTidyIllustration({ className = 'w-24 h-20' }: SvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#EDE9FE" />
      <rect x="30" y="42" width="60" height="38" rx="10" fill="#A855F7" stroke="#581C87" strokeWidth="3" />
      <circle cx="48" cy="34" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
      <rect x="64" y="24" width="18" height="18" rx="4" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
    </svg>
  );
}

export function ClueSoapIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi sabun dan air">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
      <rect x="46" y="70" width="88" height="44" rx="22" fill="#F472B6" stroke="#9D174D" strokeWidth="4" />
      <circle cx="64" cy="46" r="13" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
      <circle cx="96" cy="36" r="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
      <circle cx="120" cy="52" r="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
    </svg>
  );
}

export function ClueToyboxIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi kotak mainan">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="4" />
      <rect x="44" y="66" width="92" height="52" rx="12" fill="#FB923C" stroke="#9A3412" strokeWidth="4" />
      <circle cx="72" cy="54" r="14" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
      <rect x="96" y="40" width="26" height="26" rx="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
    </svg>
  );
}

export function ClueTrustedAdultIllustration({ className = 'w-32 h-28 sm:w-40 sm:h-32' }: SvgProps) {
  return (
    <svg viewBox="0 0 180 150" className={className} role="img" aria-label="Ilustrasi orang tua atau guru tepercaya">
      <rect x="10" y="10" width="160" height="130" rx="28" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="4" />
      <circle cx="110" cy="54" r="20" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <path d="M84 118 C86 84 134 84 136 118 Z" fill="#A855F7" stroke="#581C87" strokeWidth="3.5" />
      <circle cx="66" cy="70" r="15" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <path d="M48 118 C50 94 82 94 84 118 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />
    </svg>
  );
}
