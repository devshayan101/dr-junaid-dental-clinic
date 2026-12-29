'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BadgeIndianRupee, HeartHandshake, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function WhyUsSection() {
  const secRef = useRef<HTMLElement>(null);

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
          if (motionOK) {
            gsap.from('.why-pillar', {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: secRef.current,
                start: 'top 76%',
                once: true,
              },
            });
            gsap.from('.why-photo', {
              scale: 0.95,
              opacity: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: secRef.current,
                start: 'top 78%',
                once: true,
              },
            });
          } else {
            gsap.from('.why-pillar, .why-photo', {
              opacity: 0,
              duration: 0.16,
              scrollTrigger: { trigger: secRef.current, start: 'top 85%', once: true },
            });
          }
        }
      );
    }, secRef);
    return () => ctx.revert();
  }, []);

  const pillars = [
    {
      icon: HeartHandshake,
      title: 'Compassionate & Clear Guidance',
      desc: "Patients consistently highlight Dr. Junaid's calm, polite approach and his patience in explaining every dental condition and treatment plan clearly.",
    },
    {
      icon: ShieldCheck,
      title: 'Painless, Gentle Procedures',
      desc: 'From painless root canal therapy to dental implants and oral surgery, every visit is designed for comfort with a supportive clinic team.',
    },
    {
      icon: BadgeIndianRupee,
      title: 'Honest & Accessible Pricing',
      desc: 'High-standard dental and implant care at fair, transparent Shahjahanpur pricing—frequently praised by patients as trustworthy and not expensive.',
    },
  ];

  return (
    <section ref={secRef} id="why-us" className="py-16 sm:py-24 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 why-photo">
            <div className="rounded-3xl overflow-hidden border border-gold-500/35 shadow-2xl">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/precision-care.png`}
                alt="Precision dental care and ceramic tooth restoration"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-gold-400 mb-2">Clinical excellence</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                Why Shahjahanpur Patients Trust Dr. Junaid Alam Khan
              </h2>
              <p className="text-slate-300 mt-3 text-base leading-relaxed">
                A 5.0-star reputation across 281+ Google reviews built on patient comfort, clear communication, and reliable clinical outcomes.
              </p>
            </div>

            <div className="space-y-4">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="why-pillar glass-dark rounded-2xl p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-400/40 flex items-center justify-center shrink-0 text-gold-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">{p.title}</h3>
                      <p className="text-sm sm:text-base text-slate-300 mt-1">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
