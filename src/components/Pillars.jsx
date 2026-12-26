import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, Mic2, Calendar } from 'lucide-react';
import { pillarsData, accentTokens } from '../data/data';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = {
  Award,
  Users,
  Mic2,
  Calendar,
};

export default function Pillars() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="pillars" ref={sectionRef} className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/25 text-xs font-bold uppercase tracking-wider mb-3">
              {pillarsData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D] leading-[1.1]">
              {pillarsData.titleLead}{' '}
              <span className="italic text-[#E05A47]">{pillarsData.titleItalic}</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#14213D]/70 max-w-md leading-relaxed">
            {pillarsData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillarsData.items.map((item) => {
            const Icon = PILLAR_ICONS[item.icon] || Award;
            const token = accentTokens[item.accent] || accentTokens.coral;

            return (
              <article
                key={item.id}
                className={`pillar-card ${token.surface} border ${token.border} rounded-3xl p-7 h-full hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${token.solid} flex items-center justify-center mb-5 shadow-md`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#14213D]">
                  {item.title}
                </h3>
                <p className={`font-bengali text-xs font-semibold mt-1 ${token.text}`}>
                  {item.bengali}
                </p>
                <p className="mt-3 text-sm text-[#14213D]/75 leading-relaxed flex-1">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
