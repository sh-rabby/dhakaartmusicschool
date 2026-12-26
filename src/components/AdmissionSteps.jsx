import React from 'react';
import { Send, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { admissionStepsData, accentTokens } from '../data/data';

const STEP_ICONS = {
  Send,
  CalendarCheck,
  CheckCircle2,
};

export default function AdmissionSteps() {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#0F766E]/25 text-xs font-bold uppercase tracking-wider mb-3">
            {admissionStepsData.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
            {admissionStepsData.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {admissionStepsData.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon] || CalendarCheck;
            const token = accentTokens[step.accent] || accentTokens.coral;

            return (
              <div
                key={step.number}
                className="relative bg-white rounded-3xl p-8 border border-[#14213D]/10 shadow-sm hover:shadow-lg transition-all h-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`w-12 h-12 rounded-2xl ${token.solid} flex items-center justify-center shadow-md`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`font-display text-4xl font-bold opacity-25 ${token.text}`}>
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#14213D]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-[#14213D]/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
