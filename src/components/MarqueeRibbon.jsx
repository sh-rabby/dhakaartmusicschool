import React from 'react';
import {
  Palette,
  Mic2,
  Guitar,
  Piano,
  Sparkles,
  Feather,
  PenTool,
  Languages,
} from 'lucide-react';
import { marqueeItems } from '../data/data';

const MARQUEE_ICONS = {
  Palette,
  Mic2,
  Guitar,
  Piano,
  Sparkles,
  Feather,
  PenTool,
  Languages,
};

export default function MarqueeRibbon() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div
      className="marquee-wrapper bg-[#E05A47] text-white py-3.5 sm:py-4 overflow-hidden select-none"
      aria-label="Featured Studio Disciplines"
    >
      <div className="animate-dams-marquee items-center">
        {repeated.map((item, idx) => {
          const Icon = MARQUEE_ICONS[item.icon] || Sparkles;
          return (
            <span
              key={`${item.text}-${idx}`}
              className="inline-flex items-center text-xs sm:text-sm font-bold uppercase tracking-[0.14em] whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-2.5 px-5 sm:px-6">
                <span className="w-7 h-7 rounded-full bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#FFFBEB]" aria-hidden="true" />
                </span>
                <span>{item.text}</span>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
