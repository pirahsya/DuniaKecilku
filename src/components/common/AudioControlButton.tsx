import { useAudio } from '../../hooks/useAudio';

interface AudioControlButtonProps {
  cueKey: string;
  themeId?: string | null;
  label?: string;
  sizeClass?: string;
  showStatusLabel?: boolean;
}

/**
 * Kontrol audio narasi Bobo dengan status eksplisit:
 * - Memutar (playing) -> klik untuk menjeda
 * - Dijeda (paused) -> klik untuk melanjutkan
 * - Siap diputar (idle) -> klik untuk memutar MP3 lokal
 * - Tidak tersedia (unavailable) -> placeholder jelas tanpa error teknis
 */
export function AudioControlButton({
  cueKey,
  themeId,
  label = 'Dengarkan narasi',
  sizeClass = 'w-12 h-12 sm:w-14 sm:h-14',
  showStatusLabel = false,
}: AudioControlButtonProps) {
  const { isCueReady, narrationStatus, activeCueKey, playNarration } = useAudio();
  const ready = isCueReady(cueKey, themeId);
  const isCurrentCue = activeCueKey === cueKey;
  const isPlaying = ready && isCurrentCue && narrationStatus === 'playing';
  const isPaused = ready && isCurrentCue && narrationStatus === 'paused';

  const statusText = !ready
    ? 'Audio belum tersedia'
    : isPlaying
      ? 'Memutar'
      : isPaused
        ? 'Dijeda'
        : 'Putar suara';

  const ariaLabel = !ready
    ? `${label} (belum tersedia)`
    : isPlaying
      ? `Jeda ${label.toLowerCase()}`
      : isPaused
        ? `Lanjutkan ${label.toLowerCase()}`
        : label;

  const handleClick = () => {
    if (!ready) return;
    playNarration(cueKey, themeId);
  };

  return (
    <div className="inline-flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel}
        aria-disabled={!ready}
        aria-pressed={ready ? isPlaying : undefined}
        title={statusText}
        className={`relative ${sizeClass} rounded-full border-4 flex items-center justify-center transition-all focus-visible:outline-4 focus-visible:outline-sky-600 focus-visible:outline-offset-2 ${
          !ready
            ? 'bg-slate-200 text-slate-700 border-slate-400 cursor-default shadow-xs'
            : isPlaying
              ? 'btn-chunky bg-rose-500 border-white shadow-rose-3d text-white ring-4 ring-yellow-300'
              : isPaused
                ? 'btn-chunky bg-amber-400 border-white shadow-amber-3d text-amber-950'
                : 'btn-chunky bg-rose-400 border-white shadow-rose-3d text-white'
        }`}
      >
        {isPlaying ? (
          /* Ikon Jeda saat sedang memutar */
          <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" aria-hidden="true">
            <rect x="19" y="16" width="9" height="32" rx="3.5" />
            <rect x="36" y="16" width="9" height="32" rx="3.5" />
          </svg>
        ) : isPaused ? (
          /* Ikon Lanjut/Play saat dijeda */
          <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" aria-hidden="true">
            <path d="M22 15 L48 32 L22 49 Z" />
          </svg>
        ) : (
          /* Ikon Speaker (tersedia atau belum tersedia) */
          <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" aria-hidden="true">
            <path
              d="M12 24 H23 L38 12 V52 L23 40 H12 C9.5 40 8 38.5 8 36 V28 C8 25.5 9.5 24 12 24 Z"
              fill="currentColor"
            />
            <path
              d="M45 23 C49.5 27.5 49.5 36.5 45 41"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {!ready && (
              <line
                x1="14"
                y1="14"
                x2="50"
                y2="50"
                stroke="#334155"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}
          </svg>
        )}
      </button>

      {showStatusLabel && (
        <span
          className={`text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-full border ${
            !ready
              ? 'bg-slate-100 text-slate-700 border-slate-300'
              : isPlaying
                ? 'bg-rose-100 text-rose-900 border-rose-300'
                : isPaused
                  ? 'bg-amber-100 text-amber-950 border-amber-300'
                  : 'bg-white/90 text-amber-950 border-amber-200'
          }`}
        >
          {statusText}
        </span>
      )}
    </div>
  );
}
