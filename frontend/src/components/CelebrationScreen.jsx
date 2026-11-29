import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Icon, MaterialIcon } from '../utils/icons';
import { Button } from './Button';
import { audioEngine } from '../utils/audioEngine';
import { PREDICATE_META } from '../utils/closingGame';

export const CelebrationScreen = ({
  isOpen,
  title = 'Alhamdulillah, Pelajaran Selesai',
  description = 'Ananda sudah selesai menyimak video pembelajaran dan permainan penutup dengan sangat baik.',
  replayLabel = 'Putar Ulang Video',
  finishLabel = 'Selesai & Kembali ke Materi',
  predicate = 'EXCELLENT',
  studentName = '',
  className = '',
  onReplay,
  onFinish
}) => {
  useEffect(() => {
    if (isOpen) {
      audioEngine.playCelebration();
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const predInfo = PREDICATE_META[predicate === 'EXCELLENT' ? 'EXCELLENT' : 'GOOD'];

  return (
    <div
      className="madani-overlay-backdrop fixed inset-0 z-[9999] bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
    >
      <div className="madani-overlay-card madani-celebration-card duo-card w-full max-w-2xl my-auto overflow-y-auto p-5 sm:p-9 text-center animate-pop-in shadow-2xl border border-slate-200 bg-white rounded-3xl space-y-4 sm:space-y-6 min-w-0">
        {/* Simbol Piala / Bintang Utama (Bebas Skor Angka) */}
        <div className="flex flex-col items-center gap-2.5 sm:gap-3">
          <div className="madani-celebration-icon-wrap w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center shadow-xs shrink-0">
            <Icon name={predInfo.symbol} className="madani-celebration-icon w-14 h-14 sm:w-20 sm:h-20" />
          </div>

          <div className={`inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 sm:px-4 py-1.5 rounded-2xl border text-xs sm:text-sm font-bold max-w-full text-center ${predInfo.badgeClass}`}>
            <span className="flex items-center gap-0.5 shrink-0">
              {Array.from({ length: predInfo.starCount }).map((_, idx) => (
                <MaterialIcon key={idx} name="star" className="text-base sm:text-lg text-amber-500" />
              ))}
            </span>
            <span className="break-words">{predInfo.label} • {predInfo.praise}</span>
          </div>
        </div>

        <div className="space-y-1.5 sm:space-y-2 min-w-0">
          {studentName && (
            <p className="text-xs sm:text-base font-bold text-emerald-700 break-words">
              Ananda {studentName} {className ? `(${className})` : ''}
            </p>
          )}

          <h2
            id="celebration-title"
            className="font-duo-display text-xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight break-words"
          >
            {title}
          </h2>

          <p className="text-xs sm:text-base font-medium text-slate-600 leading-relaxed max-w-lg mx-auto break-words">
            {studentName
              ? `Catatan PJJ ananda telah tersimpan untuk Ibu Guru. ${predInfo.description}`
              : description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-xl mx-auto pt-1 sm:pt-2">
          <Button
            size="lg"
            variant="outline"
            fullWidth
            className="min-w-0 !whitespace-normal !h-auto min-h-[46px] sm:min-h-[52px] py-2.5 sm:py-3 px-4 leading-snug text-center"
            onClick={onReplay}
            icon={<MaterialIcon name="replay" className="text-xl shrink-0" />}
          >
            <span>{replayLabel}</span>
          </Button>

          <Button
            size="lg"
            variant="primary"
            fullWidth
            className="min-w-0 !whitespace-normal !h-auto min-h-[46px] sm:min-h-[52px] py-2.5 sm:py-3 px-4 leading-snug text-center"
            onClick={onFinish}
            iconRight={<MaterialIcon name="check_circle" className="text-xl shrink-0" />}
          >
            <span>{finishLabel}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
