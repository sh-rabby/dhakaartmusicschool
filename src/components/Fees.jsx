import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { feesData, accentTokens } from '../data/data';

export default function Fees({ onSelectPlan }) {
  return (
    <section id="fees" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF2F0] text-[#E05A47] border border-[#E05A47]/25 text-xs font-bold uppercase tracking-wider mb-3">
            {feesData.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
            {feesData.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#14213D]/65">
            {feesData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {feesData.tiers.map((tier) => {
            const token = accentTokens[tier.accent] || accentTokens.coral;
            const isHighlighted = tier.highlighted;

            return (
              <article
                key={tier.id}
                className={`rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-[#14213D] text-white shadow-2xl lg:-translate-y-2 border-2 border-[#F59E0B]'
                    : `${token.surface} text-[#14213D] border ${token.border} hover:-translate-y-1`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        isHighlighted
                          ? 'bg-[#F59E0B] text-[#14213D]'
                          : `border ${token.badge}`
                      }`}
                    >
                      {isHighlighted ? tier.badge : tier.bengaliName}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold mt-5">{tier.name}</h3>
                  <p
                    className={`text-xs mt-1 ${
                      isHighlighted ? 'text-white/70' : 'text-[#14213D]/65'
                    }`}
                  >
                    {tier.note}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl sm:text-5xl font-bold">{tier.price}</span>
                    <span
                      className={`text-sm font-medium ${
                        isHighlighted ? 'text-white/70' : 'text-[#14213D]/65'
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>
                  <p
                    className={`text-xs font-semibold mt-1.5 ${
                      isHighlighted ? 'text-[#F59E0B]' : token.text
                    }`}
                  >
                    {tier.admissionFee}
                  </p>

                  <ul className="mt-7 space-y-3 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isHighlighted ? 'text-[#F59E0B]' : token.text
                          }`}
                        />
                        <span className={isHighlighted ? 'text-white/85' : 'text-[#14213D]/80'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.programDefault)}
                  className={`mt-8 w-full py-3.5 rounded-full text-sm font-bold text-center transition-all cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#E05A47] text-white hover:bg-[#c84634] shadow-lg'
                      : `${token.solid} hover:opacity-90`
                  }`}
                >
                  Inquire for {tier.name.split(' ')[0]}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
