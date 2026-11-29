import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MaterialIcon } from '../utils/icons';

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-2xl',
  className = ''
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('madani-modal-open');
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('madani-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalElement = (
    <div
      className="madani-overlay-backdrop fixed inset-0 z-[9999] bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto overscroll-contain animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`madani-modal-card bg-white rounded-2xl border border-slate-200/90 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.25)] w-full ${maxWidth} p-4 sm:p-7 my-auto animate-pop-in overflow-y-auto relative min-w-0 ${className}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="madani-modal-header flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5 sm:pb-4 mb-4 sm:mb-5 min-w-0">
          <h3 className="font-duo-display text-lg sm:text-2xl font-bold text-slate-800 tracking-tight min-w-0 flex-1 break-words leading-snug">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-colors text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
            title="Tutup Modal"
            aria-label="Tutup Modal"
          >
            <MaterialIcon name="close" className="text-xl" />
          </button>
        </div>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalElement, document.body)
    : modalElement;
};
