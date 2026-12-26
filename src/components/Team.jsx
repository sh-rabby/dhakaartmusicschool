import React from 'react';
import { Quote, MessageCircle } from 'lucide-react';
import { SocialIcon } from './SocialIcons';
import { teamData, schoolInfo, accentTokens } from '../data/data';

export default function Team() {
  const { founder, mentors } = teamData;

  return (
    <section id="team" className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12 text-center max-w-2xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/25 text-xs font-bold uppercase tracking-wider mb-3">
            {teamData.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
            {teamData.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#14213D]/70">
            {teamData.subtitle}
          </p>
        </div>

        {/* Full-Width Midnight Navy Leadership Spotlight Card — Height Tuned to Text */}
        <div className="mb-12 sm:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-[#14213D] text-white shadow-2xl">
            <div className="lg:col-span-5 relative h-[280px] sm:h-[330px] lg:h-auto">
              <img
                src={founder.image}
                alt={founder.alt}
                loading="lazy"
                className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#14213D]/35" />
              <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#F59E0B] text-[#14213D] text-xs font-bold uppercase tracking-wider shadow-lg">
                Leadership &amp; Direction
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <Quote className="w-8 h-8 text-[#F59E0B]/45 mb-3" />
              <p className="font-display text-lg sm:text-xl italic leading-relaxed text-white/95">
                “{founder.quote}”
              </p>

              <p className="mt-3.5 text-sm text-white/75 leading-relaxed max-w-2xl">
                {founder.bio}
              </p>

              <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {founder.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#F59E0B] mt-0.5">
                    {founder.role} • <span className="font-bengali">{founder.bengaliRole}</span>
                  </p>
                  <p className="text-xs text-white/65 mt-1">
                    {founder.credentials} • {founder.experience}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={schoolInfo.socials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="School Facebook Page"
                    className="p-2.5 rounded-full bg-white/10 hover:bg-[#2563EB] transition-colors"
                  >
                    <SocialIcon name="Facebook" className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/${schoolInfo.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="p-2.5 rounded-full bg-white/10 hover:bg-[#0F766E] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Department Mentors Grid — Borderless Photos with Tactile Offset Color Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((mentor) => {
            const token = accentTokens[mentor.accent] || accentTokens.coral;
            return (
              <article key={mentor.id} className="group">
                <div className="pr-2.5 pb-2.5">
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-3xl ${token.solid} translate-x-2.5 translate-y-2.5 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5`}
                    />
                    <div className="relative rounded-3xl overflow-hidden bg-white aspect-[4/4]">
                      <img
                        src={mentor.image}
                        alt={mentor.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${token.badge}`}
                  >
                    {mentor.role}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#14213D] mt-2.5">
                    {mentor.name}
                  </h3>
                  <p className="text-sm text-[#14213D]/70 mt-0.5">{mentor.credentials}</p>
                  <p className={`text-xs font-semibold mt-1 ${token.text}`}>
                    {mentor.experience}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
