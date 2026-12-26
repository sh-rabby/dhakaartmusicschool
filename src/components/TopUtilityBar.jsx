import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { SocialIcon } from './SocialIcons';
import { schoolInfo } from '../data/data';

/**
 * Computes real-time studio Open/Closed status in Asia/Dhaka timezone.
 * Fri: 9:30 AM – 8:30 PM (570 – 1230 mins)
 * Sat–Thu: 3:00 PM – 9:00 PM (900 – 1260 mins)
 */
function getDhakaStudioStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const weekday = map.weekday;
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);
  const totalMinutes = hour * 60 + minute;

  const isFriday = weekday === 'Fri';
  const openMins = isFriday ? 9 * 60 + 30 : 15 * 60;
  const closeMins = isFriday ? 20 * 60 + 30 : 21 * 60;

  const isOpen = totalMinutes >= openMins && totalMinutes < closeMins;
  const todayHours = isFriday ? '9:30 AM – 8:30 PM' : '3:00 PM – 9:00 PM';

  const dhakaTime = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return { isOpen, todayHours, dhakaTime, weekday };
}

export default function TopUtilityBar() {
  const [status, setStatus] = useState(() => getDhakaStudioStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getDhakaStudioStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#14213D] text-[#FFFBF5] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-2 whitespace-nowrap">
        {/* Left: Live Dhaka Status + Location (1 single line across all viewports) */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="inline-flex items-center gap-2 font-medium shrink-0" aria-live="polite">
            <span className="relative flex h-2 w-2 shrink-0">
              {status.isOpen && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  status.isOpen ? 'bg-emerald-400' : 'bg-[#E05A47]'
                }`}
              />
            </span>
            <span className={status.isOpen ? 'text-emerald-300 font-semibold' : 'text-[#FCA5A5] font-semibold'}>
              {status.isOpen ? 'Open Now' : 'Closed'}
            </span>
            <span className="text-white/70 hidden lg:inline">
              • {status.weekday} {status.dhakaTime} BST ({status.todayHours})
            </span>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 text-white/80 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
            <span className="truncate">{schoolInfo.locationShort}</span>
          </span>
        </div>

        {/* Right: Phone Number (always visible on 1 line) + Socials (hidden on phone & tablet) */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-1.5 text-white/75">
            <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
            {schoolInfo.hoursSummary}
          </span>

          <a
            href={schoolInfo.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#FFFBF5] hover:text-[#F59E0B] transition-colors cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#E05A47] shrink-0" />
            <span>{schoolInfo.phoneDisplay}</span>
          </a>

          {/* Social media icons hidden on mobile & tablet (< lg), visible on desktop */}
          <div className="hidden lg:flex items-center gap-2 pl-2.5 border-l border-white/15">
            {schoolInfo.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Dhaka Art & Music School on ${social.name}`}
                className="p-1.5 rounded-full bg-white/10 text-white/85 hover:text-[#FFFBF5] hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                <SocialIcon name={social.name} className="w-3.5 h-3.5" />
              </a>
            ))}
            <a
              href={`https://wa.me/${schoolInfo.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Dhaka Art & Music School on WhatsApp"
              className="p-1.5 rounded-full bg-white/10 text-white/85 hover:text-[#FFFBF5] hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
