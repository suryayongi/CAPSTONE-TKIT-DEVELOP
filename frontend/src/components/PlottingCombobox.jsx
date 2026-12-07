import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { MaterialIcon } from '../utils/icons';

/**
 * Combobox dinamis untuk keterangan plotting akun (misal: Kelas A1).
 * Mendukung pencarian/filter opsi tersimpan, browsing semua opsi lewat chevron,
 * serta penambahan opsi baru secara langsung dari teks yang diketik.
 */
export const PlottingCombobox = ({
  id,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Pilih atau ketik keterangan baru (misal: Kelas A1)',
  maxLength = 80
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  const listboxId = `${inputId}-listbox`;

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [showAllOnBrowse, setShowAllOnBrowse] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const currentValue = value === undefined || value === null ? '' : String(value);
  const trimmedValue = currentValue.trim();

  // Deduplikasi opsi secara case-insensitive sambil mempertahankan urutan dan casing awal
  const uniqueOptions = useMemo(() => {
    const seen = new Set();
    const cleaned = [];

    for (const rawOpt of options) {
      const text = rawOpt === undefined || rawOpt === null ? '' : String(rawOpt).trim();
      if (!text) continue;
      const lower = text.toLowerCase();
      if (!seen.has(lower)) {
        seen.add(lower);
        cleaned.push(text);
      }
    }

    return cleaned;
  }, [options]);

  const hasExactMatch = useMemo(() => {
    if (!trimmedValue) return false;
    const lowerInput = trimmedValue.toLowerCase();
    return uniqueOptions.some((opt) => opt.toLowerCase() === lowerInput);
  }, [uniqueOptions, trimmedValue]);

  const filteredOptions = useMemo(() => {
    if (showAllOnBrowse || !trimmedValue) {
      return uniqueOptions;
    }
    const lowerQuery = trimmedValue.toLowerCase();
    return uniqueOptions.filter((opt) => opt.toLowerCase().includes(lowerQuery));
  }, [uniqueOptions, trimmedValue, showAllOnBrowse]);

  const canCreateNew = Boolean(trimmedValue) && !hasExactMatch;

  // Daftar item interaktif untuk navigasi keyboard (ArrowUp/ArrowDown/Enter)
  const navItems = useMemo(() => {
    const items = [];
    if (canCreateNew) {
      items.push({ type: 'create', value: trimmedValue });
    }
    for (const opt of filteredOptions) {
      items.push({ type: 'option', value: opt });
    }
    return items;
  }, [canCreateNew, trimmedValue, filteredOptions]);

  // Tutup dropdown saat klik di luar komponen
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setShowAllOnBrowse(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelectValue = (nextValue) => {
    onChange?.(nextValue);
    setIsOpen(false);
    setShowAllOnBrowse(false);
    setHighlightedIndex(-1);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    setShowAllOnBrowse(!trimmedValue);
    setHighlightedIndex(-1);
  };

  const handleInputChange = (event) => {
    onChange?.(event.target.value);
    setIsOpen(true);
    setShowAllOnBrowse(false);
    setHighlightedIndex(-1);
  };

  const handleChevronToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setShowAllOnBrowse(false);
      setHighlightedIndex(-1);
      return;
    }

    setIsOpen(true);
    setShowAllOnBrowse(true);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
        setShowAllOnBrowse(false);
        setHighlightedIndex(-1);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setShowAllOnBrowse(!trimmedValue);
        setHighlightedIndex(navItems.length > 0 ? 0 : -1);
      } else if (navItems.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % navItems.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setShowAllOnBrowse(!trimmedValue);
        setHighlightedIndex(navItems.length > 0 ? navItems.length - 1 : -1);
      } else if (navItems.length > 0) {
        setHighlightedIndex((prev) => (prev <= 0 ? navItems.length - 1 : prev - 1));
      }
      return;
    }

    if (event.key === 'Enter' && isOpen && highlightedIndex >= 0 && highlightedIndex < navItems.length) {
      event.preventDefault();
      handleSelectValue(navItems[highlightedIndex].value);
    }
  };

  const activeDescendantId =
    isOpen && highlightedIndex >= 0 && highlightedIndex < navItems.length
      ? `${listboxId}-item-${highlightedIndex}`
      : undefined;

  return (
    <div ref={containerRef} className="relative">
      <input
        ref={inputRef}
        id={inputId}
        name={name}
        type="text"
        value={currentValue}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeDescendantId}
        onFocus={handleInputFocus}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="pjj-field-control w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600"
      />

      <button
        type="button"
        aria-label={isOpen ? 'Tutup daftar opsi' : 'Lihat semua opsi'}
        aria-expanded={isOpen}
        onMouseDown={(event) => event.preventDefault()}
        onClick={handleChevronToggle}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors focus:outline-none focus:text-emerald-700"
      >
        <MaterialIcon name={isOpen ? 'expand_less' : 'expand_more'} className="text-xl" />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-30 max-h-56 overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-lg py-1"
        >
          {canCreateNew && (
            <li
              id={`${listboxId}-item-0`}
              role="option"
              aria-selected={highlightedIndex === 0}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => handleSelectValue(trimmedValue)}
              className={`px-3.5 py-2.5 text-sm cursor-pointer flex items-center gap-2 border-b border-slate-100 transition-colors ${
                highlightedIndex === 0
                  ? 'bg-emerald-100 text-emerald-900 font-semibold'
                  : 'bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 font-semibold'
              }`}
            >
              <MaterialIcon name="add_circle" className="text-lg text-emerald-600 shrink-0" />
              <span className="truncate">+ Tambah opsi baru: &ldquo;{trimmedValue}&rdquo;</span>
            </li>
          )}

          {filteredOptions.map((option, idx) => {
            const navIdx = canCreateNew ? idx + 1 : idx;
            const isSelected = Boolean(trimmedValue) && option.toLowerCase() === trimmedValue.toLowerCase();
            const isHighlighted = highlightedIndex === navIdx;

            return (
              <li
                key={option}
                id={`${listboxId}-item-${navIdx}`}
                role="option"
                aria-selected={isSelected}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => handleSelectValue(option)}
                className={`px-3.5 py-2 text-sm cursor-pointer flex items-center justify-between gap-2 transition-colors ${
                  isHighlighted
                    ? 'bg-slate-100 text-slate-900 font-medium'
                    : isSelected
                      ? 'bg-emerald-50 text-emerald-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <MaterialIcon name="check" className="text-base text-emerald-600 shrink-0" />
                )}
              </li>
            );
          })}

          {filteredOptions.length === 0 && !canCreateNew && (
            <li className="px-3.5 py-2.5 text-sm text-slate-400 italic">
              Belum ada opsi tersimpan. Ketik untuk menambah baru.
            </li>
          )}
        </ul>
      )}
    </div>
  );
};
