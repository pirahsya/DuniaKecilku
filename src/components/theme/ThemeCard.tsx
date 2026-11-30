import type { ThemeDefinition } from '../../types/theme';
import { ChunkyButton } from '../common/ChunkyButton';

interface ThemeCardProps {
  theme: ThemeDefinition;
  isSelected: boolean;
  onSelect: (theme: ThemeDefinition) => void;
}

export function ThemeCard({ theme, isSelected, onSelect }: ThemeCardProps) {
  const isAvailable = theme.status === 'active';

  return (
    <div
      className={`relative rounded-[2rem] border-4 p-5 sm:p-6 shadow-card-soft flex flex-col items-center text-center gap-3 transition-transform ${
        theme.accent.cardBgClass
      } ${theme.accent.cardBorderClass} ${
        isSelected ? 'ring-4 ring-amber-400' : ''
      } ${!isAvailable ? 'opacity-80' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full text-white ${
            isAvailable ? theme.accent.badgeBgClass : 'bg-slate-400'
          }`}
        >
          {isAvailable ? 'Kandidat Tema Awal' : 'Segera Hadir'}
        </span>
        {theme.approvalStatus === 'pending_review' && (
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
            Menunggu Validasi Guru
          </span>
        )}
      </div>

      {/* Slot Visual Pendukung Tema (Placeholder Fondasi) */}
      <div
        className="w-36 h-24 rounded-2xl bg-white/80 border-2 border-dashed border-amber-300 flex items-center justify-center text-xs font-semibold text-amber-800 px-3"
        aria-hidden="true"
      >
        Slot Ilustrasi Tema
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-amber-950">
        {theme.title}
      </h2>

      <p className="text-sm sm:text-base text-amber-900/90 leading-snug max-w-xs">
        {theme.shortDescription}
      </p>

      <ChunkyButton
        tone={isAvailable ? 'emerald' : 'neutral'}
        disabled={!isAvailable}
        onClick={() => onSelect(theme)}
        className="mt-1 px-7 py-3 text-lg"
      >
        {isSelected ? 'Lihat Pengantar' : 'Pilih Tema'}
      </ChunkyButton>
    </div>
  );
}
