import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { scheduleData, accentTokens } from '../data/data';

export default function Schedule() {
  const [dayFilter, setDayFilter] = useState('All');

  const filteredSchedule =
    dayFilter === 'All'
      ? scheduleData.batches
      : scheduleData.batches.filter((row) => row.dayFilter === dayFilter);

  return (
    <section id="schedule" className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#0F766E]/25 text-xs font-bold uppercase tracking-wider mb-3">
              {scheduleData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
              {scheduleData.title}
            </h2>
            <p className="mt-2 text-sm text-[#14213D]/65">{scheduleData.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Filter batch timetable by day"
            className="flex flex-wrap gap-2"
          >
            {scheduleData.days.map((day) => {
              const active = dayFilter === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDayFilter(day)}
                  className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'text-white shadow-md'
                      : 'bg-white text-[#14213D]/75 border border-[#14213D]/15 hover:border-[#2563EB]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="scheduleDayPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#2563EB]"
                    />
                  )}
                  <span className="relative z-10">{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Card Stack (Zero horizontal scrolling on phones) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
          {filteredSchedule.map((row) => {
            const token = accentTokens[row.accent] || accentTokens.coral;
            return (
              <div
                key={row.id}
                className="rounded-3xl bg-white border border-[#14213D]/10 p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${token.text}`}>
                    {row.dayFilter}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${token.badge}`}>
                    {row.level}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#14213D] leading-snug">
                  {row.discipline}
                </h3>
                <div className="space-y-1.5 text-xs text-[#14213D]/75 pt-2 border-t border-[#14213D]/10">
                  <div className="flex items-center gap-2 font-semibold text-[#14213D]">
                    <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{row.time} • {row.batchType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#E05A47]" />
                    <span>{row.room}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden md:block bg-white rounded-3xl border border-[#14213D]/10 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#14213D] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-6 font-semibold">Time</th>
                  <th className="py-4 px-6 font-semibold">Discipline</th>
                  <th className="py-4 px-6 font-semibold">Level</th>
                  <th className="py-4 px-6 font-semibold">Batch Type</th>
                  <th className="py-4 px-6 font-semibold">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#14213D]/10 text-sm">
                {filteredSchedule.map((row) => {
                  const token = accentTokens[row.accent] || accentTokens.coral;
                  return (
                    <tr key={row.id} className="hover:bg-[#FFFBF5] transition-colors">
                      <td className="py-4 px-6 font-semibold text-[#14213D]">
                        <div>{row.time}</div>
                        <div className={`text-xs font-semibold ${token.text}`}>
                          {row.dayFilter}
                        </div>
                      </td>
                      <td className="py-4 px-6 font-bold text-[#14213D]">{row.discipline}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${token.badge}`}
                        >
                          {row.level}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-[#14213D]/75">{row.batchType}</td>
                      <td className="py-4 px-6 text-[#14213D]/75">{row.room}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
