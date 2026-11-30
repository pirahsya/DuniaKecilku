interface IllustrationSvgProps {
  className?: string;
}

export function ButterflyIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: IllustrationSvgProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible drop-shadow-md`}
      role="img"
      aria-label="Ilustrasi kupu-kupu"
    >
      <g className="anim-wing-l">
        <path
          d="M116 96 C78 32 18 42 26 92 C31 120 75 118 114 106 Z"
          fill="#F472B6"
          stroke="#701A75"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M114 108 C72 114 38 148 56 172 C74 194 114 162 118 122 Z"
          fill="#FB923C"
          stroke="#701A75"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="82" r="15" fill="#FDE047" stroke="#701A75" strokeWidth="3" />
        <circle cx="78" cy="146" r="10" fill="#FEF08A" />
      </g>
      <g className="anim-wing-r">
        <path
          d="M124 96 C162 32 222 42 214 92 C209 120 165 118 126 106 Z"
          fill="#F472B6"
          stroke="#701A75"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M126 108 C168 114 202 148 184 172 C166 194 126 162 122 122 Z"
          fill="#FB923C"
          stroke="#701A75"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <circle cx="176" cy="82" r="15" fill="#FDE047" stroke="#701A75" strokeWidth="3" />
        <circle cx="162" cy="146" r="10" fill="#FEF08A" />
      </g>
      <path d="M113 58 Q100 32 88 38" fill="none" stroke="#701A75" strokeWidth="4" strokeLinecap="round" />
      <circle cx="86" cy="39" r="5" fill="#FDE047" stroke="#701A75" strokeWidth="3" />
      <path d="M127 58 Q140 32 152 38" fill="none" stroke="#701A75" strokeWidth="4" strokeLinecap="round" />
      <circle cx="154" cy="39" r="5" fill="#FDE047" stroke="#701A75" strokeWidth="3" />
      <ellipse cx="120" cy="122" rx="14" ry="42" fill="#A855F7" stroke="#581C87" strokeWidth="4" />
      <circle cx="120" cy="70" r="22" fill="#C084FC" stroke="#581C87" strokeWidth="4" />
      <circle cx="112" cy="68" r="3.8" fill="#3B0764" />
      <circle cx="128" cy="68" r="3.8" fill="#3B0764" />
      <circle cx="106" cy="75" r="4" fill="#FDA4AF" opacity="0.8" />
      <circle cx="134" cy="75" r="4" fill="#FDA4AF" opacity="0.8" />
      <path d="M113 76 Q120 83 127 76" fill="none" stroke="#3B0764" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BeeIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: IllustrationSvgProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible drop-shadow-md`}
      role="img"
      aria-label="Ilustrasi lebah"
    >
      <g className="anim-bee">
        <ellipse
          cx="106"
          cy="64"
          rx="28"
          ry="18"
          transform="rotate(-24 106 64)"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="4"
        />
        <ellipse
          cx="144"
          cy="64"
          rx="28"
          ry="18"
          transform="rotate(24 144 64)"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="4"
        />
        <path d="M180 116 L194 116 L180 124 Z" fill="#451A03" />
        <ellipse cx="126" cy="116" rx="58" ry="42" fill="#FDE047" stroke="#451A03" strokeWidth="4.5" />
        <path d="M112 75 Q118 116 112 157" fill="none" stroke="#451A03" strokeWidth="14" strokeLinecap="round" />
        <path d="M144 77 Q150 116 144 155" fill="none" stroke="#451A03" strokeWidth="14" strokeLinecap="round" />
        <circle cx="76" cy="112" r="30" fill="#FACC15" stroke="#451A03" strokeWidth="4.5" />
        <path d="M68 83 Q58 58 46 64" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
        <circle cx="45" cy="65" r="5" fill="#451A03" />
        <path d="M84 82 Q88 58 98 62" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
        <circle cx="99" cy="63" r="5" fill="#451A03" />
        <circle cx="66" cy="108" r="4.5" fill="#451A03" />
        <circle cx="67.5" cy="106.5" r="1.6" fill="#FFFFFF" />
        <circle cx="86" cy="108" r="4.5" fill="#451A03" />
        <circle cx="87.5" cy="106.5" r="1.6" fill="#FFFFFF" />
        <circle cx="59" cy="118" r="5.5" fill="#FB7185" opacity="0.65" />
        <circle cx="93" cy="118" r="5.5" fill="#FB7185" opacity="0.65" />
        <path d="M69 119 Q76 127 83 119" fill="none" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function AntIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: IllustrationSvgProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible drop-shadow-md`}
      role="img"
      aria-label="Ilustrasi semut"
    >
      <g className="anim-ant">
        <path d="M106 132 L92 162 L84 164" fill="none" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M124 134 L122 164 L114 166" fill="none" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M144 132 L156 162 L166 164" fill="none" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M116 134 L106 158" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
        <path d="M136 134 L144 158" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
        <path d="M158 130 L176 156" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="172" cy="116" rx="34" ry="26" fill="#EA580C" stroke="#7C2D12" strokeWidth="4.5" />
        <ellipse cx="126" cy="122" rx="24" ry="20" fill="#F97316" stroke="#7C2D12" strokeWidth="4.5" />
        <circle cx="76" cy="98" r="32" fill="#FB923C" stroke="#7C2D12" strokeWidth="4.5" />
        <path d="M68 68 Q56 42 40 48" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
        <circle cx="39" cy="49" r="5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
        <path d="M84 68 Q94 42 108 48" fill="none" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
        <circle cx="109" cy="49" r="5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.5" />
        <circle cx="65" cy="96" r="4.5" fill="#431407" />
        <circle cx="66.5" cy="94.5" r="1.6" fill="#FFFFFF" />
        <circle cx="85" cy="96" r="4.5" fill="#431407" />
        <circle cx="86.5" cy="94.5" r="1.6" fill="#FFFFFF" />
        <circle cx="57" cy="106" r="5.5" fill="#FDA4AF" opacity="0.75" />
        <circle cx="93" cy="106" r="5.5" fill="#FDA4AF" opacity="0.75" />
        <path d="M68 107 Q75 116 83 107" fill="none" stroke="#431407" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="174" cy="104" rx="10" ry="5" fill="#FDBA74" opacity="0.6" />
      </g>
    </svg>
  );
}

export function LadybugIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: IllustrationSvgProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible drop-shadow-md`}
      role="img"
      aria-label="Ilustrasi kepik"
    >
      <g className="anim-ladybug">
        <path d="M72 146 L58 162" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <path d="M108 154 L104 170" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <path d="M148 152 L156 168" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <path d="M178 142 L192 158" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <circle cx="74" cy="116" r="30" fill="#334155" stroke="#0F172A" strokeWidth="4.5" />
        <path d="M60 90 Q46 68 34 76" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        <circle cx="33" cy="77" r="5" fill="#F43F5E" stroke="#0F172A" strokeWidth="2.5" />
        <path d="M76 86 Q76 64 90 66" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        <circle cx="91" cy="67" r="5" fill="#F43F5E" stroke="#0F172A" strokeWidth="2.5" />
        <path
          d="M78 138 C76 74 128 54 172 78 C200 94 204 134 190 148 C156 154 110 154 78 138 Z"
          fill="#F43F5E"
          stroke="#0F172A"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M100 104 Q146 112 192 134" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="122" cy="86" r="10" fill="#1E293B" />
        <circle cx="158" cy="94" r="11" fill="#1E293B" />
        <circle cx="122" cy="128" r="9.5" fill="#1E293B" />
        <circle cx="164" cy="130" r="8.5" fill="#1E293B" />
        <circle cx="62" cy="112" r="7.5" fill="#FFFFFF" />
        <circle cx="61" cy="112" r="3.8" fill="#0F172A" />
        <circle cx="80" cy="112" r="7.5" fill="#FFFFFF" />
        <circle cx="79" cy="112" r="3.8" fill="#0F172A" />
        <path d="M62 126 Q70 133 78 126" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CaterpillarIllustration({
  className = 'w-44 h-36 sm:w-56 sm:h-48',
}: IllustrationSvgProps) {
  return (
    <svg
      viewBox="0 0 240 200"
      className={`${className} overflow-visible drop-shadow-md`}
      role="img"
      aria-label="Ilustrasi ulat"
    >
      <g className="anim-caterpillar">
        <path
          d="M22 156 Q120 132 220 156 Q130 184 22 156 Z"
          fill="#22C55E"
          stroke="#14532D"
          strokeWidth="4"
        />
        <path d="M36 156 Q120 148 205 156" fill="none" stroke="#86EFAC" strokeWidth="3" strokeLinecap="round" />
        <circle cx="182" cy="126" r="22" fill="#A3E635" stroke="#365314" strokeWidth="4" />
        <circle cx="150" cy="114" r="25" fill="#84CC16" stroke="#365314" strokeWidth="4" />
        <circle cx="116" cy="120" r="26" fill="#A3E635" stroke="#365314" strokeWidth="4" />
        <circle cx="114" cy="146" r="5" fill="#FACC15" stroke="#365314" strokeWidth="2.5" />
        <circle cx="148" cy="142" r="5" fill="#FACC15" stroke="#365314" strokeWidth="2.5" />
        <circle cx="180" cy="146" r="5" fill="#FACC15" stroke="#365314" strokeWidth="2.5" />
        <circle cx="74" cy="100" r="32" fill="#4ADE80" stroke="#14532D" strokeWidth="4.5" />
        <path d="M62 70 Q52 46 42 52" fill="none" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
        <circle cx="41" cy="53" r="5.5" fill="#FDE047" stroke="#14532D" strokeWidth="2.5" />
        <path d="M84 70 Q94 46 104 52" fill="none" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
        <circle cx="105" cy="53" r="5.5" fill="#FDE047" stroke="#14532D" strokeWidth="2.5" />
        <circle cx="63" cy="96" r="4.8" fill="#14532D" />
        <circle cx="64.5" cy="94.5" r="1.7" fill="#FFFFFF" />
        <circle cx="84" cy="96" r="4.8" fill="#14532D" />
        <circle cx="85.5" cy="94.5" r="1.7" fill="#FFFFFF" />
        <circle cx="54" cy="106" r="5.5" fill="#FDA4AF" opacity="0.75" />
        <circle cx="92" cy="106" r="5.5" fill="#FDA4AF" opacity="0.75" />
        <path d="M65 108 Q74 117 83 108" fill="none" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
