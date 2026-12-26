import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Compass, Music } from 'lucide-react';
import { heroData, schoolInfo } from '../data/data';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-parallax-main', {
        y: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-secondary', {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-tertiary', {
        y: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-[#FFFBF5]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F59E0B]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#2563EB]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative">
        {/* Left Editorial Content */}
        <div className="lg:col-span-6">
          <div className="hero-stagger inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF2F0] border border-[#E05A47]/25 text-[#E05A47] text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-[#E05A47] shrink-0" aria-hidden="true" />
            <span>{heroData.eyebrow}</span>
          </div>

          <h1 className="hero-stagger font-display text-[2.35rem] sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-bold text-[#14213D] leading-[1.08] tracking-tight">
            {heroData.titleLine1}{' '}
            <span className="text-[#E05A47] italic">{heroData.titleAccent1}</span>{' '}
            <span className="text-[#2563EB]">{heroData.titleAccent2}</span> &amp;{' '}
            <span className="text-[#0F766E] underline decoration-[#F59E0B] decoration-4 underline-offset-8">
              {heroData.titleAccent3}
            </span>{' '}
            {heroData.titleEnd}
          </h1>

          <p className="hero-stagger font-bengali text-lg text-[#14213D]/85 font-semibold mt-6">
            {heroData.bengaliTitle}
          </p>

          <p className="hero-stagger mt-4 text-base sm:text-lg text-[#14213D]/70 leading-relaxed max-w-xl">
            {heroData.subcopy}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#admissions"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#E05A47] text-white font-semibold shadow-xl shadow-[#E05A47]/25 hover:bg-[#c84634] hover:-translate-y-0.5 transition-all"
            >
              <span>{heroData.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#programs"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/95 backdrop-blur-md border border-[#14213D]/15 text-[#14213D] font-semibold shadow-tactile-navy hover:bg-[#14213D] hover:text-[#FFFBF5] hover:border-[#14213D] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-7 h-7 rounded-full bg-[#EFF6FF] text-[#2563EB] group-hover:bg-white/15 group-hover:text-[#F59E0B] flex items-center justify-center transition-colors">
                <Compass className="w-4 h-4" />
              </span>
              <span>{heroData.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>

          <div className="hero-stagger mt-10 pt-7 border-t border-[#14213D]/10 grid grid-cols-3 gap-4 max-w-md">
            {heroData.highlights.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-[#14213D]/60 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Multi-Frame Arch Collage */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] h-[360px] sm:h-[470px] lg:h-[520px]">
            <div aria-hidden="true" className="absolute -top-3 left-3 sm:-top-4 sm:left-6 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-[#F59E0B]" />
            <div
              aria-hidden="true"
              className="absolute bottom-4 right-0 sm:bottom-6 sm:-right-3 w-20 h-20 sm:w-28 sm:h-28 rounded-3xl bg-[#0F766E]/15 border-2 border-[#0F766E]/25"
            />

            {/* Arch-Topped Main Studio Frame */}
            <div className="hero-parallax-main absolute top-4 right-3 sm:top-6 sm:right-6 w-[74%] sm:w-[72%] h-[78%] rounded-t-[120px] sm:rounded-t-[160px] rounded-b-[24px] sm:rounded-b-[28px] overflow-hidden border-4 border-white shadow-2xl bg-[#FEF2F0]">
              <img
                src={heroData.images.main.src}
                alt={heroData.images.main.alt}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Official School Crest Seal */}
            <div className="flex absolute -top-1 right-1 z-20 w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-white p-1 border-2 border-[#F59E0B]/60 shadow-xl items-center justify-center">
              <img
                src={schoolInfo.logo}
                alt="Dhaka Art & Music School Official Crest — প্রতিভা বিকাশের লক্ষ্যে"
                loading="eager"
                className="w-full h-full object-contain rounded-full"
              />
            </div>

            {/* Secondary Bottom-Left Music Frame */}
            <div className="hero-parallax-secondary absolute bottom-2 left-0 w-[48%] h-[42%] rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-[#EFF6FF] z-10">
              <img
                src={heroData.images.secondary.src}
                alt={heroData.images.secondary.alt}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Tertiary Tilted Art Frame */}
            <div className="hero-parallax-tertiary hidden sm:block absolute top-16 left-2 w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg rotate-[-6deg] z-10">
              <img
                src={heroData.images.tertiary.src}
                alt={heroData.images.tertiary.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Trial Pill */}
            <div className="absolute bottom-4 right-1 sm:bottom-10 sm:right-2 z-20 bg-white/95 backdrop-blur-md border border-[#14213D]/10 rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 shadow-xl flex items-center gap-2.5 sm:gap-3.5">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                <Music className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="font-display text-base sm:text-xl font-bold text-[#14213D] leading-none">
                  Free Trial
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-[#14213D]/65 mt-0.5 sm:mt-1">
                  Open for Ages 4+
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
