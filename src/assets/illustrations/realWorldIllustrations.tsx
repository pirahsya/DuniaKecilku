interface RealWorldSvgProps {
  className?: string;
}

export function RealWorldBannerIllustration({
  className = 'w-full max-w-xl h-auto',
}: RealWorldSvgProps) {
  return (
    <svg
      viewBox="0 0 560 220"
      className={`${className} rounded-3xl border-4 border-emerald-400 bg-sky-100 shadow-md`}
      role="img"
      aria-label="Ilustrasi Bobo dan anak mengamati serangga di taman dari jarak aman"
    >
      <rect width="560" height="220" fill="#BAE6FD" />
      <circle cx="500" cy="44" r="24" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
      <ellipse cx="110" cy="42" rx="42" ry="18" fill="#FFFFFF" />
      <ellipse cx="140" cy="46" rx="30" ry="14" fill="#FFFFFF" />

      <path d="M0 140 Q180 105 340 138 T560 125 L560 220 L0 220 Z" fill="#86EFAC" />
      <path d="M0 170 Q240 142 560 170 L560 220 L0 220 Z" fill="#4ADE80" />

      {/* Semak bunga tempat serangga hinggap di jarak aman */}
      <circle cx="445" cy="158" r="34" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
      <circle cx="485" cy="166" r="28" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
      <circle cx="410" cy="170" r="24" fill="#22C55E" stroke="#15803D" strokeWidth="3.5" />
      <circle cx="450" cy="144" r="10" fill="#F472B6" />
      <circle cx="450" cy="144" r="4.5" fill="#FDE047" />
      <circle cx="482" cy="156" r="9" fill="#C084FC" />
      <circle cx="482" cy="156" r="4" fill="#FDE047" />

      {/* Kupu-kupu di atas bunga */}
      <g className="anim-float" transform="translate(425, 68) scale(0.32)">
        <path
          d="M116 96 C78 32 18 42 26 92 C31 120 75 118 114 106 Z"
          fill="#F472B6"
          stroke="#701A75"
          strokeWidth="8"
        />
        <path
          d="M124 96 C162 32 222 42 214 92 C209 120 165 118 126 106 Z"
          fill="#F472B6"
          stroke="#701A75"
          strokeWidth="8"
        />
        <ellipse cx="120" cy="112" rx="16" ry="38" fill="#A855F7" stroke="#581C87" strokeWidth="6" />
      </g>

      {/* Garis putus-putus penanda jarak aman */}
      <path
        d="M275 126 Q345 96 410 116"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeDasharray="8 8"
        strokeLinecap="round"
      />

      {/* Anak mengamati dari sisi kiri */}
      <g transform="translate(150, 74)">
        <ellipse cx="52" cy="96" rx="26" ry="26" fill="#FB923C" stroke="#7C2D12" strokeWidth="3.5" />
        <circle cx="52" cy="48" r="26" fill="#FED7AA" stroke="#7C2D12" strokeWidth="3.5" />
        <path d="M26 42 Q52 14 78 42 Q66 32 52 34 Q38 32 26 42 Z" fill="#451A03" />
        <circle cx="60" cy="47" r="3.2" fill="#451A03" />
        <circle cx="46" cy="47" r="3.2" fill="#451A03" />
        <path d="M48 58 Q55 64 62 58" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
        <path d="M74 88 L106 72" stroke="#FED7AA" strokeWidth="10" strokeLinecap="round" />
      </g>

      {/* Bobo penjelajah di sisi kiri */}
      <g transform="translate(30, 56) scale(0.68)">
        <circle cx="64" cy="54" r="20" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
        <circle cx="156" cy="54" r="20" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
        <ellipse cx="110" cy="156" rx="46" ry="42" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
        <ellipse cx="110" cy="160" rx="28" ry="25" fill="#FEF3C7" />
        <path
          d="M72 126 Q110 144 148 126 Q142 146 110 149 Q78 146 72 126 Z"
          fill="#38BDF8"
          stroke="#0369A1"
          strokeWidth="3.5"
        />
        <ellipse cx="110" cy="86" rx="52" ry="44" fill="#D99B66" stroke="#5C3317" strokeWidth="4" />
        <ellipse cx="110" cy="102" rx="22" ry="16" fill="#FEF3C7" />
        <ellipse cx="110" cy="95" rx="8" ry="6" fill="#5C3317" />
        <circle cx="92" cy="84" r="6" fill="#3B1D0A" />
        <circle cx="132" cy="84" r="6" fill="#3B1D0A" />
        <path d="M100 106 Q110 115 120 106" fill="none" stroke="#3B1D0A" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="110" cy="42" rx="52" ry="11" fill="#FDE047" stroke="#5C3317" strokeWidth="3.5" />
        <path d="M74 41 C78 16 142 16 146 41 Z" fill="#FACC15" stroke="#5C3317" strokeWidth="3.5" />
      </g>
    </svg>
  );
}

export function StepGardenIllustration({
  className = 'w-24 h-20',
}: RealWorldSvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#E0F2FE" />
      <circle cx="90" cy="28" r="12" fill="#FDE047" />
      <path d="M6 68 Q60 52 114 68 V94 H6 Z" fill="#4ADE80" />
      <rect x="28" y="48" width="10" height="28" rx="4" fill="#92400E" />
      <circle cx="33" cy="42" r="18" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
      <circle cx="78" cy="70" r="8" fill="#F472B6" />
      <circle cx="78" cy="70" r="3.5" fill="#FDE047" />
    </svg>
  );
}

export function StepSafeDistanceIllustration({
  className = 'w-24 h-20',
}: RealWorldSvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#DCFCE7" />
      <circle cx="40" cy="46" r="18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4.5" />
      <line x1="28" y1="60" x2="18" y2="76" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 48 H78" stroke="#15803D" strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round" />
      <circle cx="92" cy="52" r="12" fill="#F43F5E" stroke="#0F172A" strokeWidth="3" />
      <circle cx="84" cy="52" r="6" fill="#334155" />
      <circle cx="94" cy="48" r="2.2" fill="#0F172A" />
      <circle cx="94" cy="56" r="2.2" fill="#0F172A" />
    </svg>
  );
}

export function StepObserveColorsIllustration({
  className = 'w-24 h-20',
}: RealWorldSvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FEF3C7" />
      <ellipse cx="60" cy="44" rx="34" ry="20" fill="#FFFFFF" stroke="#B45309" strokeWidth="3.5" />
      <circle cx="60" cy="44" r="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
      <circle cx="60" cy="44" r="5" fill="#0F172A" />
      <circle cx="63" cy="41" r="2.2" fill="#FFFFFF" />
      <circle cx="34" cy="78" r="8" fill="#F43F5E" />
      <circle cx="52" cy="78" r="8" fill="#FACC15" />
      <circle cx="70" cy="78" r="8" fill="#4ADE80" />
      <circle cx="88" cy="78" r="8" fill="#A855F7" />
    </svg>
  );
}

export function StepShareStoryIllustration({
  className = 'w-24 h-20',
}: RealWorldSvgProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <rect x="6" y="6" width="108" height="88" rx="18" fill="#FCE7F3" />
      <circle cx="82" cy="48" r="16" fill="#FED7AA" stroke="#7C2D12" strokeWidth="3" />
      <path d="M64 88 C66 68 98 68 100 88 Z" fill="#A855F7" stroke="#581C87" strokeWidth="3" />
      <circle cx="42" cy="58" r="13" fill="#FED7AA" stroke="#7C2D12" strokeWidth="3" />
      <path d="M28 88 C30 73 54 73 56 88 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="3" />
      <rect x="24" y="14" width="44" height="24" rx="12" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3" />
      <circle cx="46" cy="26" r="6" fill="#FACC15" />
    </svg>
  );
}
