import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqData } from '../data/data';

const FAQ_COLORS = ['bg-[#E05A47]', 'bg-[#2563EB]', 'bg-[#F59E0B]', 'bg-[#0F766E]'];

export default function Faq() {
  const [openId, setOpenId] = useState(faqData.items[0]?.id ?? null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF2F0] text-[#E05A47] border border-[#E05A47]/25 text-xs font-bold uppercase tracking-wider mb-3">
            {faqData.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
            {faqData.title}
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const iconColor = FAQ_COLORS[idx % FAQ_COLORS.length];

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#14213D]/10 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-lg sm:text-xl font-bold text-[#14213D]">
                    {item.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full ${iconColor} text-white flex items-center justify-center shrink-0 transition-transform duration-200`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-[#14213D]/70 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
