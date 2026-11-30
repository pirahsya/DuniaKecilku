interface ThemePreviewProps {
  className?: string;
}

export function InsectsThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: ThemePreviewProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#ECFCCB" />
      <path d="M8 94 Q90 74 172 94 V122 H8 Z" fill="#86EFAC" />
      <g transform="translate(22,12) scale(0.42)">
        <path d="M116 96 C78 32 18 42 26 92 C31 120 75 118 114 106 Z" fill="#F472B6" stroke="#701A75" strokeWidth="7" />
        <path d="M124 96 C162 32 222 42 214 92 C209 120 165 118 126 106 Z" fill="#F472B6" stroke="#701A75" strokeWidth="7" />
        <ellipse cx="120" cy="112" rx="16" ry="38" fill="#A855F7" stroke="#581C87" strokeWidth="6" />
        <circle cx="120" cy="68" r="22" fill="#C084FC" stroke="#581C87" strokeWidth="6" />
      </g>
      <g transform="translate(106,62)">
        <circle cx="24" cy="22" r="18" fill="#F43F5E" stroke="#0F172A" strokeWidth="3.5" />
        <circle cx="10" cy="24" r="10" fill="#334155" stroke="#0F172A" strokeWidth="3" />
        <circle cx="22" cy="16" r="3.5" fill="#0F172A" />
        <circle cx="32" cy="23" r="3.5" fill="#0F172A" />
        <circle cx="22" cy="29" r="3.5" fill="#0F172A" />
      </g>
      <circle cx="40" cy="96" r="7" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
    </svg>
  );
}

export function BodyThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: ThemePreviewProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#FEF3C7" />
      <circle cx="90" cy="52" r="26" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <path d="M64 46 Q90 16 116 46 Q104 34 90 36 Q76 34 64 46 Z" fill="#451A03" />
      <circle cx="81" cy="52" r="3.2" fill="#451A03" />
      <circle cx="99" cy="52" r="3.2" fill="#451A03" />
      <path d="M83 61 Q90 67 97 61" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
      <path d="M62 114 C64 82 116 82 118 114 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="3.5" />
      <path d="M114 92 L134 72" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
      <path d="M66 92 L48 76" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

export function AnimalsThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: ThemePreviewProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#E0F2FE" />
      <path d="M8 94 Q90 80 172 94 V122 H8 Z" fill="#86EFAC" />
      <polygon points="48,54 58,34 68,52" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
      <polygon points="88,52 98,34 108,54" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
      <circle cx="78" cy="68" r="24" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3.5" />
      <circle cx="70" cy="66" r="3" fill="#451A03" />
      <circle cx="86" cy="66" r="3" fill="#451A03" />
      <path d="M74 74 Q78 78 82 74" fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="132" cy="84" r="15" fill="#FDE047" stroke="#A16207" strokeWidth="3" />
      <ellipse cx="145" cy="86" rx="7" ry="4" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
      <circle cx="135" cy="80" r="2.5" fill="#451A03" />
    </svg>
  );
}

export function FoodThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: ThemePreviewProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#FCE7F3" />
      <circle cx="68" cy="74" r="26" fill="#F43F5E" stroke="#881337" strokeWidth="3.5" />
      <path d="M68 48 Q72 34 80 34" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="82" cy="40" rx="10" ry="5" transform="rotate(-20 82 40)" fill="#4ADE80" stroke="#14532D" strokeWidth="2.5" />
      <circle cx="60" cy="72" r="3" fill="#451A03" />
      <circle cx="76" cy="72" r="3" fill="#451A03" />
      <path d="M63 80 Q68 85 73 80" fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M116 48 L140 56 L122 104 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M128 50 L124 34 M130 50 L138 36" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function HomeThemePreview({
  className = 'w-36 h-28 sm:w-44 sm:h-32',
}: ThemePreviewProps) {
  return (
    <svg viewBox="0 0 180 130" className={className} aria-hidden="true">
      <rect x="8" y="8" width="164" height="114" rx="22" fill="#E0E7FF" />
      <path d="M8 98 H172 V122 H8 Z" fill="#86EFAC" />
      <rect x="52" y="58" width="76" height="48" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="3.5" />
      <polygon points="42,62 90,24 138,62" fill="#FB7185" stroke="#9F1239" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="80" y="76" width="20" height="30" rx="5" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
      <circle cx="66" cy="76" r="8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
      <circle cx="114" cy="76" r="8" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
    </svg>
  );
}
