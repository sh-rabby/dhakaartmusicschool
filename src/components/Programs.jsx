import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { programCategories, programsData, accentTokens } from '../data/data';

export default function Programs({ onReserveTrial }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPrograms =
    activeCategory === 'All'
      ? programsData.items
      : programsData.items.filter((prog) => prog.category === activeCategory);

  return (
    <section id="programs" className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF2F0] text-[#E05A47] border border-[#E05A47]/25 text-xs font-bold uppercase tracking-wider mb-3">
              {programsData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
              {programsData.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter programs by discipline"
            className="flex flex-wrap gap-2"
          >
            {programCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'text-white shadow-md'
                      : 'bg-white text-[#14213D]/75 border border-[#14213D]/15 hover:border-[#E05A47]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="programFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#14213D]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => {
              const token = accentTokens[program.accent] || accentTokens.coral;
              return (
                <motion.article
                  key={program.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="bg-white rounded-3xl overflow-hidden border border-[#14213D]/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-md ${token.solid}`}
                    >
                      {program.category}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#14213D]/60 mb-3">
                      <span className={`px-2.5 py-0.5 rounded-full border ${token.badge}`}>
                        {program.ageGroup}
                      </span>
                      <span>• {program.duration}</span>
                      <span>• {program.sessions}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#14213D]">
                      {program.title}
                    </h3>
                    <p className={`font-bengali text-xs font-semibold mt-1 ${token.text}`}>
                      {program.bengaliTitle}
                    </p>
                    <p className="mt-3 text-sm text-[#14213D]/70 leading-relaxed">
                      {program.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs font-medium text-[#14213D]/80 flex-1">
                      {program.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${token.text}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onReserveTrial(program.title)}
                      className={`mt-6 w-full py-3 rounded-full ${token.solid} text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer`}
                    >
                      <span>Reserve Free Trial</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
