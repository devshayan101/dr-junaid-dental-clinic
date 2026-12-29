'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { CLINIC } from '@/data/clinic';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState({ open: true, text: CLINIC.hoursShort });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600000);
    const day = ist.getDay();
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const isOpen = day !== 0 && mins >= 570 && mins < 1290;
    if (isOpen) {
      setStatus({ open: true, text: 'Open Now · Until 9:30 PM' });
    } else if (day === 0) {
      setStatus({ open: false, text: 'Closed Sunday · Opens Mon 9:30 AM' });
    } else {
      setStatus({ open: false, text: 'Closed Now · Mon–Sat 9:30 AM – 9:30 PM' });
    }
  }, []);

  const navLinks = [
    { href: '#treatments', label: 'Treatments' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Location' },
  ];

  return (
    <>
      <div className="bg-navy-950 text-slate-200 border-b border-gold-500/20 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-gold-500 inline-block" />
            <span className="tracking-wide font-medium text-gold-300">{CLINIC.area}</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200">
              <span className={`w-1.5 h-1.5 rounded-full ${status.open ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span>{status.text}</span>
            </span>
          </div>
          <a
            href={`tel:${CLINIC.phoneTel}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <span>{CLINIC.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-ivory-200 shadow-sm">
        <motion.div
          style={{ scaleX }}
          className="h-0.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 origin-left"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-navy-900 to-navy-700 border-2 border-gold-500 flex items-center justify-center shrink-0 shadow-sm">
              <span className="font-serif text-xl font-bold text-gold-300">JK</span>
            </div>
            <div className="truncate">
              <p className="font-serif text-xl sm:text-2xl font-bold text-navy-900 leading-tight truncate">
                {CLINIC.name}
              </p>
              <p className="text-[11px] font-medium text-gold-700 truncate">{CLINIC.subtitle}</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-navy-900 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.a
              href="#appointment"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="hidden sm:inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-gold-300 border border-gold-500/70 text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Visit</span>
            </motion.a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-ivory-200 text-navy-900 hover:bg-ivory-100 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white border-t border-ivory-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg"
            >
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-navy-900 hover:bg-ivory-100"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 flex gap-2">
                <a
                  href="#appointment"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center bg-navy-900 text-gold-300 border border-gold-500 text-sm font-semibold py-2.5 rounded-xl"
                >
                  Book Visit
                </a>
                <a
                  href={`tel:${CLINIC.phoneTel}`}
                  className="flex-1 text-center bg-ivory-100 text-navy-900 border border-ivory-200 text-sm font-semibold py-2.5 rounded-xl"
                >
                  Call Clinic
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
