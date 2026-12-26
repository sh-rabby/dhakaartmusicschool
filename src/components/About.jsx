import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Sparkles } from 'lucide-react';
import { aboutData, schoolInfo } from '../data/data';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Tilted Editorial Studio Portrait */}
          <div className="lg:col-span-5 relative about-reveal px-2 sm:px-0">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.2rem] bg-[#F59E0B]/20 -rotate-2"
              />
              <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl aspect-[4/5]">
                <img
                  src={aboutData.image.src}
                  alt={aboutData.image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-5 -right-2 sm:right-4 bg-[#14213D] text-white rounded-2xl px-5 py-4 shadow-xl border border-white/10">
                <div className="font-display text-3xl font-bold text-[#F59E0B] leading-none">
                  {schoolInfo.established}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80 mt-1">
                  Established in Demra
                </div>
              </div>
            </div>
          </div>

          {/* Right Heritage, Mission & Vision */}
          <div className="lg:col-span-7 about-reveal">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF2F0] text-[#E05A47] border border-[#E05A47]/25 text-xs font-bold uppercase tracking-wider mb-4">
              {aboutData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D] leading-[1.12]">
              {aboutData.title}
            </h2>
            <p className="font-bengali text-base font-semibold text-[#0F766E] mt-3">
              {aboutData.bengaliBadge}
            </p>
            <p className="mt-5 text-base text-[#14213D]/75 leading-relaxed">
              {aboutData.lead}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#EFF6FF] border border-[#2563EB]/20 p-5">
                <div className="flex items-center gap-2.5 font-display text-lg font-bold text-[#14213D]">
                  <span className="w-8 h-8 rounded-xl bg-[#2563EB] text-white flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  {aboutData.mission.title}
                </div>
                <p className="mt-2.5 text-sm text-[#14213D]/75 leading-relaxed">
                  {aboutData.mission.text}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F0FDFA] border border-[#0F766E]/20 p-5">
                <div className="flex items-center gap-2.5 font-display text-lg font-bold text-[#14213D]">
                  <span className="w-8 h-8 rounded-xl bg-[#0F766E] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  {aboutData.vision.title}
                </div>
                <p className="mt-2.5 text-sm text-[#14213D]/75 leading-relaxed">
                  {aboutData.vision.text}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-7 border-t border-[#14213D]/10 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {aboutData.milestones.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold text-[#14213D]/60 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
