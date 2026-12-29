'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CLINIC } from '@/data/clinic';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOK: '(prefers-reduced-motion: no-preference)',
          motionReduce: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { motionOK } = context.conditions ?? { motionOK: true };
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

          if (motionOK) {
            tl.from('.hero-badge', { y: 18, opacity: 0, duration: 0.55 })
              .from('.hero-line', { yPercent: 105, opacity: 0, duration: 0.72, stagger: 0.1 }, '-=0.35')
              .from('.hero-sub', { y: 18, opacity: 0, duration: 0.55 }, '-=0.38')
              .from('.hero-cta', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.32')
              .from('.hero-media', { scale: 0.96, y: 24, opacity: 0, duration: 0.8 }, '-=0.65')
              .from('.hero-stat', { y: 22, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.45');

            gsap.to('.hero-parallax-img', {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: rootRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
              },
            });
          } else {
            tl.from('.hero-badge, .hero-line, .hero-sub, .hero-cta, .hero-media, .hero-stat', {
              opacity: 0,
              duration: 0.16,
              stagger: 0.02,
            });
          }
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { val: '5.0 ★', lbl: `${CLINIC.reviewCount}+ Verified Google Reviews` },
    { val: 'Mon – Sat', lbl: '9:30 AM – 9:30 PM Daily' },
    { val: 'Painless RCT', lbl: 'Gentle Modern Endodontics' },
    { val: 'Implant Centre', lbl: 'Permanent Tooth Replacement' },
  ];

  return (
    <section ref={rootRef} className="hero-bg text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="hero-badge inline-flex items-center gap-2.5 bg-gold-500/15 border border-gold-400/60 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-gold-300">
              <span className="text-gold-400 tracking-widest">★★★★★</span>
              <span>5.0 Rated by 281+ Patients on Google</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight text-white">
              <span className="block overflow-hidden">
                <span className="hero-line block">Advanced Dental Care</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-gold-400">and Painless Implants</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">in Shahjahanpur</span>
              </span>
            </h1>

            <p className="hero-sub text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Trusted by families across Shahjahanpur for gentle root canals, permanent dental implants, and compassionate smile care — opposite Old District Hospital, Bijlipura.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <motion.a
                href="#appointment"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="hero-cta inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950 font-bold text-sm sm:text-base px-7 py-3.5 rounded-xl shadow-lg shadow-gold-500/20"
              >
                <span>Book Appointment Today</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={`https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent('Hello Dr. Junaid Alam Khan, I would like to book a dental consultation.')}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="hero-cta inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-colors"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>WhatsApp: {CLINIC.phoneDisplay}</span>
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-6 hero-media">
            <div className="relative rounded-3xl overflow-hidden border border-gold-500/35 shadow-2xl">
              <div className="overflow-hidden aspect-video">
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clinic-suite.png`}
                  alt="Modern dental clinic treatment suite"
                  className="hero-parallax-img w-full h-full object-cover scale-105 will-change-transform"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 bg-navy-950/85 backdrop-blur-md border border-gold-500/30 rounded-2xl px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-gold-300">Anta Chauraha Rd, Bijlipura</p>
                  <p className="text-sm font-medium text-white">Opposite Old District Hospital, Shahjahanpur</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {CLINIC.hoursShort}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {stats.map((s) => (
            <div key={s.val} className="hero-stat glass-dark rounded-2xl p-5">
              <p className="font-serif text-3xl sm:text-4xl font-bold text-gold-300">{s.val}</p>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{s.lbl}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
