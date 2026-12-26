import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SocialIcon } from './SocialIcons';
import DamsLogo from './DamsLogo';
import { navLinks, schoolInfo } from '../data/data';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#14213D] text-white pt-16 pb-20 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div>
            <div className="mb-4">
              <DamsLogo variant="dark" size="lg" />
            </div>
            <p className="font-bengali text-xs text-[#F59E0B] mb-2">{schoolInfo.tagline}</p>
            <p className="text-sm text-white/70 leading-relaxed">
              {schoolInfo.mottoEnglish} — Cultural centre in Demra, Dhaka nurturing fine arts, music, dance &amp; creativity.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-sm text-white/75">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">
              Visit &amp; Hours
            </h4>
            <p className="text-sm text-white/75 leading-relaxed">{schoolInfo.fullAddress}</p>
            <p className="text-sm text-white/75 mt-2">{schoolInfo.hoursSummary}</p>
            <a
              href={schoolInfo.phoneHref}
              className="block text-sm text-white/90 mt-2 font-semibold hover:text-[#F59E0B] transition-colors"
            >
              {schoolInfo.phoneDisplay}
            </a>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F59E0B] mb-4">
              Connect With Us
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {schoolInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-3 rounded-full bg-white/10 hover:bg-[#2563EB] transition-colors"
                >
                  <SocialIcon name={social.name} className="w-4 h-4" />
                </a>
              ))}
              <a
                href={`https://wa.me/${schoolInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-3 rounded-full bg-white/10 hover:bg-[#0F766E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 text-center sm:text-left">
          <span>
            © {CURRENT_YEAR} {schoolInfo.name} ({schoolInfo.bengaliName}). All rights reserved.
          </span>
          <span>
            Built with <span aria-label="love">❤️</span> by{' '}
            <a
              href="https://suzualhaque.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F59E0B] font-semibold hover:text-white underline decoration-[#F59E0B]/45 underline-offset-4 transition-colors"
            >
              Suzaul Haque
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
