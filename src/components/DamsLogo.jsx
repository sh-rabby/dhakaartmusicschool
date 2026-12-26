import React from 'react';
import { schoolInfo } from '../data/data';

/**
 * Official Dhaka Art & Music School circular crest emblem paired with editorial wordmark.
 */
export default function DamsLogo({
  variant = 'light',
  showText = true,
  size = 'responsive',
  className = '',
}) {
  const isDarkBg = variant === 'dark';
  const sizeClasses =
    size === 'lg'
      ? 'w-12 h-12 sm:w-14 sm:h-14'
      : size === 'sm'
        ? 'w-9 h-9 sm:w-10 sm:h-10'
        : 'w-10 h-10 sm:w-12 sm:h-12';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      <div
        className={`${sizeClasses} rounded-full bg-white p-0.5 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105 ${
          isDarkBg
            ? 'ring-2 ring-[#F59E0B]/70 shadow-lg shadow-black/25'
            : 'ring-2 ring-[#14213D]/15 shadow-sm'
        }`}
      >
        <img
          src={schoolInfo.logo}
          alt="Dhaka Art & Music School official crest — প্রতিভা বিকাশের লক্ষ্যে"
          loading="eager"
          className="w-full h-full object-contain rounded-full"
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight min-w-0">
          <span
            className={`font-display text-[15px] sm:text-lg font-bold tracking-tight truncate ${
              isDarkBg ? 'text-[#FFFBF5]' : 'text-[#14213D]'
            }`}
          >
            {schoolInfo.name}
          </span>
          <span
            className={`font-bengali text-[11px] sm:text-xs font-semibold tracking-wide truncate ${
              isDarkBg ? 'text-[#F59E0B]' : 'text-[#E05A47]'
            }`}
          >
            {schoolInfo.mottoBengali}
          </span>
        </div>
      )}
    </div>
  );
}
