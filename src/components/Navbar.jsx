import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, Phone, MapPin } from 'lucide-react';
import DamsLogo from './DamsLogo';
import { navLinks, schoolInfo } from '../data/data';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleMobileNav = (href) => {
    setDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFBF5]/95 backdrop-blur-md shadow-sm'
            : 'bg-[#FFFBF5]/90 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
          <a
            href="#top"
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A47] rounded-xl min-w-0 cursor-pointer"
            aria-label="Dhaka Art & Music School Home"
          >
            <DamsLogo variant="light" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-semibold text-[#14213D]/80 hover:text-[#14213D] whitespace-nowrap transition-colors group cursor-pointer"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#E05A47] rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#admissions"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E05A47] text-white text-sm font-semibold shadow-lg shadow-[#E05A47]/25 hover:bg-[#c84634] hover:-translate-y-0.5 transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Book Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-white border border-[#14213D]/10 text-[#14213D] hover:bg-[#FEF2F0] hover:border-[#E05A47]/30 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#14213D] text-[#FFFBF5] flex flex-col justify-start px-6 pt-5 pb-6 overflow-y-auto xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4 shrink-0">
              <DamsLogo variant="dark" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-[#E05A47] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <motion.nav
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.06, duration: 0.22 }}
              className="mt-4 space-y-0.5"
            >
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleMobileNav(link.href)}
                  className="w-full text-left flex items-center justify-between py-3 px-2 rounded-xl font-display text-xl sm:text-2xl font-semibold text-white/90 hover:text-[#F59E0B] hover:bg-white/5 hover:pl-3 border-b border-white/10 transition-all cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </motion.nav>

            <div className="mt-auto pt-6 space-y-3.5 shrink-0">
              <button
                type="button"
                onClick={() => handleMobileNav('#admissions')}
                className="w-full text-center py-3.5 sm:py-4 rounded-full bg-[#E05A47] hover:bg-[#c84634] text-white font-semibold shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Book Free Trial Class</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {schoolInfo.locationShort}
                </span>
                <a
                  href={schoolInfo.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E05A47]" />
                  {schoolInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
