interface StarProgressBarProps {
  total: number;
  completedCount: number;
}

export function StarProgressBar({ total, completedCount }: StarProgressBarProps) {
  return (
    <div
      className="flex items-center gap-2 bg-white/90 px-5 py-2 rounded-full border-4 border-amber-300 shadow-sm"
      role="status"
      aria-label={`Progres ${completedCount} dari ${total} bintang`}
    >
      {Array.from({ length: total }, (_, idx) => {
        const filled = idx < completedCount;
        return (
          <svg
            key={idx}
            viewBox="0 0 64 64"
            className={`w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-300 ${
              filled ? 'scale-110' : 'scale-95 opacity-60'
            }`}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M32 7 L39.5 22.5 L56.5 25 L44.2 37 L47.1 54 L32 46 L16.9 54 L19.8 37 L7.5 25 L24.5 22.5 Z"
              fill={filled ? '#FACC15' : '#E2E8F0'}
              stroke={filled ? '#B45309' : '#94A3B8'}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {filled && (
              <>
                <circle cx="27" cy="29" r="2.6" fill="#78350F" />
                <circle cx="37" cy="29" r="2.6" fill="#78350F" />
                <path
                  d="M28 35 Q32 39 36 35"
                  stroke="#78350F"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>
        );
      })}
    </div>
  );
}
