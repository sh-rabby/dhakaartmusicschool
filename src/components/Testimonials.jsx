import React from 'react';
import { Star } from 'lucide-react';
import { testimonialsData, accentTokens } from '../data/data';

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#F59E0B]/40 text-xs font-bold uppercase tracking-wider mb-3">
            {testimonialsData.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
            {testimonialsData.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonialsData.items.map((item) => {
            const token = accentTokens[item.accent] || accentTokens.coral;
            return (
              <article
                key={item.id}
                className={`${token.surface} border ${token.border} rounded-3xl p-8 h-full flex flex-col justify-between shadow-sm`}
              >
                <div>
                  <div className="flex items-center gap-1 mb-5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <p className="font-display text-lg italic text-[#14213D] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#14213D]/10">
                  <div className="font-bold text-[#14213D]">{item.author}</div>
                  <div className={`text-xs font-semibold mt-0.5 ${token.text}`}>
                    {item.role}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
