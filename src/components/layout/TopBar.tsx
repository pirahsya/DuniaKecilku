import { useNavigate } from 'react-router-dom';
import { useAudio } from '../../hooks/useAudio';
import type { LearningStage } from '../../types/session';
import { AudioControlButton } from '../common/AudioControlButton';
import { StepProgressBar } from './StepProgressBar';

interface TopBarProps {
  stage: LearningStage;
  themeId?: string;
  backTo?: string;
  audioCueKey: string;
}

export function TopBar({ stage, themeId, backTo, audioCueKey }: TopBarProps) {
  const navigate = useNavigate();
  const { isBgmEnabled, toggleBgm, stopNarration } = useAudio();

  const handleNavigate = (path: string) => {
    stopNarration();
    navigate(path);
  };

  const isInsideThemeActivity =
    stage === 'material' ||
    stage === 'digital_quiz' ||
    stage === 'real_world' ||
    stage === 'follow_up' ||
    stage === 'celebration';

  const isFocusStage =
    stage === 'real_world' ||
    stage === 'digital_quiz' ||
    stage === 'follow_up';

  const bgmLabel = !isBgmEnabled
    ? 'Nyalakan musik latar (saat ini nonaktif)'
    : isFocusStage
      ? 'Matikan musik latar (sedang dijeda otomatis agar fokus)'
      : 'Matikan musik latar (saat ini aktif)';

  return (
    <header className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-4 pb-2 flex flex-wrap items-center justify-between gap-2">
      {/* Navigasi Kiri: Proporsional, target sentuh >= 48px */}
      <div className="flex items-center gap-2">
        {stage === 'home' ? (
          <div className="flex items-center gap-2 bg-white/95 px-4 py-2 rounded-full border-4 border-amber-300 shadow-sm">
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500 inline-block" aria-hidden="true" />
            <span className="text-base sm:text-xl font-bold text-amber-950">
              Dunia Kecilku
            </span>
          </div>
        ) : (
          <>
            {backTo && (
              <button
                type="button"
                onClick={() => handleNavigate(backTo)}
                aria-label="Kembali ke halaman sebelumnya"
                title="Kembali"
                className="btn-chunky w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 border-4 border-white shadow-amber-3d flex items-center justify-center text-amber-950"
              >
                <svg viewBox="0 0 64 64" className="w-7 h-7" fill="none" aria-hidden="true">
                  <path
                    d="M40 14 L20 32 L40 50"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            {isInsideThemeActivity && (
              <button
                type="button"
                onClick={() => handleNavigate('/tema')}
                aria-label="Kembali ke daftar tema"
                title="Daftar Tema"
                className="btn-chunky h-12 sm:h-14 px-3.5 sm:px-4 rounded-full bg-emerald-600 border-4 border-white shadow-emerald-3d flex items-center gap-1.5 text-white text-sm sm:text-base font-bold"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <rect x="3" y="3" width="8" height="8" rx="2" />
                  <rect x="13" y="3" width="8" height="8" rx="2" />
                  <rect x="3" y="13" width="8" height="8" rx="2" />
                  <rect x="13" y="13" width="8" height="8" rx="2" />
                </svg>
                <span className="hidden sm:inline">Tema</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNavigate('/')}
              aria-label="Kembali ke beranda"
              title="Beranda"
              className="btn-chunky w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-sky-600 border-4 border-white shadow-sky-3d flex items-center justify-center text-white"
            >
              <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" aria-hidden="true">
                <path
                  d="M10 30 L32 11 L54 30"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 28 V52 H47 V28"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Tengah: Indikator 4 tahap tema (tampil di semua ukuran layar saat dalam tema) */}
      {isInsideThemeActivity && (
        <div className="order-3 w-full flex justify-center sm:order-2 sm:w-auto">
          <StepProgressBar currentStage={stage} />
        </div>
      )}

      {/* Kanan: Toggle BGM opsional (default nonaktif) & Kontrol Audio Narasi */}
      <div className="flex items-center gap-2 sm:order-3">
        <button
          type="button"
          onClick={toggleBgm}
          aria-label={bgmLabel}
          aria-pressed={isBgmEnabled}
          title={bgmLabel}
          className={`btn-chunky w-12 h-12 sm:w-14 sm:h-14 rounded-full border-4 border-white flex items-center justify-center text-white ${
            !isBgmEnabled
              ? 'bg-slate-600 shadow-sm'
              : isFocusStage
                ? 'bg-amber-600 shadow-amber-3d'
                : 'bg-emerald-600 shadow-emerald-3d'
          }`}
        >
          <svg viewBox="0 0 64 64" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" aria-hidden="true">
            <path
              d="M26 46 V16 L50 11 V41"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="19" cy="46" r="8" fill="currentColor" />
            <circle cx="43" cy="41" r="8" fill="currentColor" />
            {!isBgmEnabled && (
              <line
                x1="12"
                y1="12"
                x2="52"
                y2="52"
                stroke="#FEF08A"
                strokeWidth="6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <AudioControlButton cueKey={audioCueKey} themeId={themeId} />
      </div>
    </header>
  );
}
