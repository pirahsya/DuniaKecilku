import { useAudio } from '../../hooks/useAudio';

interface AudioControlButtonProps {
  cueKey: string;
  themeId?: string | null;
  label?: string;
  sizeClass?: string;
}

/**
 * Kontrol audio narasi Bobo.
 * Ketika aset MP3 belum tersedia (ready: false), tombol tampil sebagai placeholder
 * yang jelas dan ramah anak tanpa memunculkan pesan error teknis.
 */
export function AudioControlButton({
  cueKey,
  themeId,
  label = 'Dengarkan narasi',
  sizeClass = 'w-12 h-12 sm:w-14 sm:h-14',
}: AudioControlButtonProps) {
  const { isCueReady, isSpeaking, activeCueKey, playNarration } = useAudio();
  const ready = isCueReady(cueKey, themeId);
  const currentlyPlaying = isSpeaking && activeCueKey === cueKey;

  const handleClick = () => {
    if (!ready) return;
    playNarration(cueKey, themeId);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ready ? label : `${label} (suara segera hadir)`}
      aria-disabled={!ready}
      aria-pressed={ready ? currentlyPlaying : undefined}
      title={ready ? label : 'Audio narasi belum tersedia'}
      className={`relative ${sizeClass} rounded-full border-4 border-white flex items-center justify-center transition-opacity focus-visible:outline-4 focus-visible:outline-sky-600 focus-visible:outline-offset-2 ${
        ready
          ? 'btn-chunky bg-rose-400 shadow-rose-3d text-white'
          : 'bg-slate-300 text-slate-600 cursor-default shadow-sm'
      } ${currentlyPlaying ? 'ring-4 ring-yellow-300' : ''}`}
    >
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
            stroke="#64748B"
            strokeWidth="5"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  );
}
