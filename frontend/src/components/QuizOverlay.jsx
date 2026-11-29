import React, { useState, useEffect, useRef } from 'react';
import { MaterialIcon, Icon } from '../utils/icons';
import { Button } from './Button';
import { audioEngine } from '../utils/audioEngine';
import { formatSecondsToMMSS } from '../utils/formatters';

export const QuizOverlay = ({
  cuePoint,
  onComplete,
  onSkip,
  isPreview = false
}) => {
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'correct' | 'wrong', message: string }
  const [selectedOptId, setSelectedOptId] = useState(null);
  const [flashcardRevealed, setFlashcardRevealed] = useState(false);
  const [timerRemaining, setTimerRemaining] = useState(8);
  const timerIntervalRef = useRef(null);

  // Bacakan soal saat kuis muncul
  useEffect(() => {
    if (!cuePoint) return;

    setAnsweredCorrectly(false);
    setHadWrongAttempt(false);
    setFeedback(null);
    setSelectedOptId(null);
    setFlashcardRevealed(false);

    audioEngine.playPop();

    if (cuePoint.tipe_interaksi === 'ACTION_PROMPT') {
      const totalSec = Number(cuePoint.payload_interaksi && cuePoint.payload_interaksi.timer_detik) || 8;
      setTimerRemaining(totalSec);

      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = setInterval(() => {
        setTimerRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            audioEngine.playTick(true);
            audioEngine.playCorrect();
            setAnsweredCorrectly(true);
            return 0;
          }
          audioEngine.playTick(false);
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [cuePoint]);

  if (!cuePoint) return null;

  const handleSelectOption = (opt) => {
    if (answeredCorrectly) return;

    setSelectedOptId(opt.id);

    if (opt.is_correct) {
      audioEngine.playCorrect();
      setAnsweredCorrectly(true);
      const msg =
        (cuePoint.payload_interaksi && cuePoint.payload_interaksi.feedback_benar) ||
        'MasyaAllah, tepat sekali jawaban teman-teman!';
      setFeedback({ type: 'correct', message: msg });
    } else {
      audioEngine.playWrong();
      setHadWrongAttempt(true);
      const msg =
        (cuePoint.payload_interaksi && cuePoint.payload_interaksi.feedback_salah) ||
        'Hampir tepat. Ayo kita coba amati dan pilih jawaban lainnya ya.';
      setFeedback({ type: 'wrong', message: msg });
    }
  };

  const handleRevealFlashcard = () => {
    setFlashcardRevealed(true);
    setAnsweredCorrectly(true);
    audioEngine.playCorrect();
  };

  const options = (cuePoint.payload_interaksi && cuePoint.payload_interaksi.options) || [];
  const quizTypeLabel =
    cuePoint.tipe_interaksi === 'MULTIPLE_CHOICE'
      ? 'Kuis Pilihan Ganda'
      : cuePoint.tipe_interaksi === 'FLASHCARD_REVEAL'
      ? 'Tebak Lisan'
      : 'Ayo Tirukan Gerakan';

  return (
    <div
      className="madani-overlay-backdrop fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto overscroll-contain animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      {/* Modal Popup Kuis Responsif Portrait & Landscape HP hingga Layar Kelas */}
      <div className="madani-overlay-card duo-card w-full max-w-5xl lg:w-[76vw] my-auto overflow-y-auto p-4 sm:p-8 lg:p-10 animate-pop-in shadow-2xl text-[#1E293B] bg-white border-2 border-[#E5E5E5] rounded-3xl sm:rounded-[32px] flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          {/* Header Kuis */}
          <div className="madani-overlay-header flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5 pb-3 border-b-2 border-[#E5E5E5] min-w-0">
            <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
              <span className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl bg-[#F7F7F7] text-[#4B4B4B] text-xs sm:text-sm font-bold border border-[#E5E5E5] max-w-full">
                <MaterialIcon name="quiz" className="text-base text-[#0EA5E9] shrink-0" />
                <span className="break-words">
                  {quizTypeLabel} • Menit{' '}
                  <span className="font-mono tabular-nums">
                    {formatSecondsToMMSS(cuePoint.detik_muncul || 0)}
                  </span>
                </span>
              </span>

              {isPreview && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:py-1.5 rounded-xl bg-[#EDE9FE] text-[#6D28D9] text-xs font-extrabold border border-[#C4B5FD] max-w-full">
                  <MaterialIcon name="visibility" className="text-sm shrink-0" />
                  <span className="break-words">Pratinjau Ukuran Asli Ruang Tonton Siswa</span>
                </span>
              )}
            </div>

            {isPreview ? (
              <Button
                size="sm"
                variant="outline"
                onClick={onSkip}
                icon={<MaterialIcon name="close" className="text-base" />}
              >
                Tutup Pratinjau
              </Button>
            ) : (
              <span className="text-xs sm:text-sm font-bold text-[#777777]">
                Pilih Jawaban di Bawah
              </span>
            )}
          </div>

          {/* Stimulus & Pertanyaan (Jelas di Layar Kelas, Ringkas di HP Portrait & Landscape) */}
          <div className="madani-quiz-stimulus flex flex-col sm:flex-row items-center gap-3 sm:gap-5 bg-[#F7F7F7] p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-[#E5E5E5] mb-4 sm:mb-6 min-w-0">
            <div className="madani-quiz-stimulus-icon-wrap w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border-2 border-[#E5E5E5] p-2 flex items-center justify-center shrink-0 shadow-sm">
              <Icon name={cuePoint.ikon_stimulus || 'question'} className="madani-quiz-stimulus-icon w-11 h-11 sm:w-14 sm:h-14" />
            </div>
            <h2 className="madani-quiz-question font-duo-display text-lg sm:text-3xl lg:text-4xl font-bold text-[#1E293B] text-center sm:text-left leading-tight flex-1 min-w-0 break-words">
              {cuePoint.judul_pertanyaan}
            </h2>
          </div>

          {/* 1. Tipe MULTIPLE_CHOICE (Grid Opsi Taktil 3D Responsif) */}
          {cuePoint.tipe_interaksi === 'MULTIPLE_CHOICE' && (
            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              <div className={`grid grid-cols-1 ${options.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3 sm:gap-5`}>
                {options.map((opt, idx) => {
                  const isSelected = selectedOptId === opt.id;
                  const isCorrect = opt.is_correct && answeredCorrectly;
                  const isWrong = isSelected && !opt.is_correct;

                  let tileClass = 'madani-quiz-tile duo-tile p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center text-center gap-2 sm:gap-4 cursor-pointer relative min-h-[116px] sm:min-h-[200px] lg:min-h-[230px] rounded-2xl sm:rounded-[28px] min-w-0';
                  if (isCorrect) tileClass += ' duo-tile-correct';
                  else if (isWrong) tileClass += ' duo-tile-wrong';
                  else if (isSelected) tileClass += ' duo-tile-selected';

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt)}
                      className={tileClass}
                      type="button"
                    >
                      <span className="madani-quiz-tile-badge absolute top-2.5 left-2.5 sm:top-3 sm:left-3 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border border-[#E5E5E5] bg-white text-[#4B4B4B] font-duo-display text-xs sm:text-base font-bold flex items-center justify-center shadow-xs">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <div className="my-0.5 sm:my-1.5 shrink-0">
                        <Icon name={opt.emoji || 'star'} className="madani-quiz-tile-icon w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24" />
                      </div>
                      <span className="madani-quiz-tile-label font-duo-display text-base sm:text-2xl lg:text-3xl font-bold text-[#1E293B] leading-snug break-words max-w-full">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Tipe FLASHCARD_REVEAL */}
          {cuePoint.tipe_interaksi === 'FLASHCARD_REVEAL' && (
            <div className="mb-4 sm:mb-6 flex flex-col items-center text-center">
              {!flashcardRevealed ? (
                <button
                  type="button"
                  onClick={handleRevealFlashcard}
                  className="duo-btn duo-btn-sky w-full max-w-xl p-5 sm:p-10 rounded-2xl sm:rounded-[32px] !h-auto flex flex-col items-center justify-center gap-2.5 sm:gap-3 cursor-pointer"
                >
                  <Icon name="flashcard" className="madani-quiz-tile-icon w-14 h-14 sm:w-20 sm:h-20" />
                  <span className="font-duo-display text-xl sm:text-3xl lg:text-4xl font-bold">
                    Buka Kartu Rahasia
                  </span>
                  <span className="text-xs sm:text-base font-bold text-white/95 bg-black/20 px-4 py-1.5 rounded-full">
                    Klik untuk Membuka Jawaban
                  </span>
                </button>
              ) : (
                <div className="w-full max-w-xl p-5 sm:p-9 rounded-2xl sm:rounded-[32px] bg-[#D1FAE5] text-[#065F46] border-2 border-[#10B981] shadow-lg flex flex-col items-center justify-center gap-2.5 sm:gap-3.5 animate-pop-in">
                  <Icon name="star" className="madani-quiz-tile-icon w-12 h-12 sm:w-16 sm:h-16" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#059669]">
                    Jawaban Guru & Teman-Teman
                  </span>
                  <p className="font-duo-display text-xl sm:text-3xl lg:text-4xl font-bold leading-relaxed text-[#065F46] break-words max-w-full">
                    {cuePoint.payload_interaksi?.jawaban_balik || 'Luar biasa!'}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 3. Tipe ACTION_PROMPT */}
          {cuePoint.tipe_interaksi === 'ACTION_PROMPT' && (
            <div className="mb-4 sm:mb-6 flex flex-col items-center text-center space-y-3 sm:space-y-4">
              <div className="madani-celebration-icon-wrap w-24 h-24 sm:w-36 sm:h-36 rounded-full border-4 border-[#0EA5E9] bg-[#E0F2FE] text-[#0284C7] font-duo-display text-3xl sm:text-5xl font-extrabold flex items-center justify-center shadow-md tabular-nums font-mono">
                {timerRemaining}s
              </div>
              {cuePoint.payload_interaksi?.instruksi_tambahan && (
                <p className="text-sm sm:text-xl lg:text-2xl font-bold text-[#0369A1] bg-[#E0F2FE] px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-2xl border border-[#BAE6FD] break-words max-w-full">
                  {cuePoint.payload_interaksi.instruksi_tambahan}
                </p>
              )}
            </div>
          )}

          {/* Banner Feedback Jawaban */}
          {feedback && (
            <div
              className={`p-3.5 sm:p-5 rounded-2xl mb-4 sm:mb-6 flex items-center gap-3 border-2 animate-pop-in min-w-0 ${
                feedback.type === 'correct'
                  ? 'bg-[#D1FAE5] text-[#065F46] border-[#10B981]'
                  : 'bg-[#FFF5D6] text-[#92400E] border-[#FFC800]'
              }`}
            >
              <MaterialIcon
                name={feedback.type === 'correct' ? 'check_circle' : 'info'}
                className="text-2xl sm:text-3xl shrink-0"
              />
              <span className="text-sm sm:text-lg lg:text-xl font-bold leading-snug break-words min-w-0">
                {feedback.message}
              </span>
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="madani-overlay-footer flex flex-wrap items-center justify-between gap-2.5 pt-4 sm:pt-5 border-t-2 border-[#E5E5E5]">
          <Button size="md" variant="outline" onClick={onSkip}>
            {isPreview ? 'Tutup Pratinjau Soal' : 'Lewati Kuis'}
          </Button>

          {answeredCorrectly && (
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onComplete && onComplete({ hadWrongAttempt })}
              iconRight={<MaterialIcon name="arrow_forward" className="text-xl sm:text-2xl" />}
              className="ml-auto"
            >
              {isPreview ? 'Selesai Uji Coba' : 'Lanjutkan Video'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
