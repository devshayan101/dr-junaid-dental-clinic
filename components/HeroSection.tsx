'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Phone, Star, Clock, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { CLINIC } from '@/data/clinic';
import { Button } from '@/components/ui/Primitives';
import { useMotionPreference } from '@/components/MotionProvider';

function computeClinicStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const istMinutes =
    ((now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440 + 1440) % 1440;
  const istDate = new Date(now.getTime() + 330 * 60 * 1000);
  const day = istDate.getUTCDay(); // 0 = Sunday
  if (day === 0) {
    return { isOpen: false, label: 'Closed today (Sunday), opens Monday at 9:30 AM' };
  }
  const openMin = 9 * 60 + 30;
  const closeMin = 21 * 60 + 30;
  if (istMinutes >= openMin && istMinutes < closeMin) {
    return { isOpen: true, label: 'Open now until 9:30 PM' };
  }
  return { isOpen: false, label: 'Closed now, opens 9:30 AM to 9:30 PM' };
}

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const { isReduced } = useMotionPreference();
  const [status, setStatus] = useState<{ isOpen: boolean; label: string }>({
    isOpen: true,
    label: 'Open Monday to Saturday, 9:30 AM to 9:30 PM',
  });

  useEffect(() => {
    setStatus(computeClinicStatus());
  }, []);

  useEffect(() => {
    if (isReduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);
    return () => ctx.revert();
  }, [isReduced]);

  return (
    <section id="top" ref={rootRef} className="border-b border-hairline">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-16">
        <div className="flex flex-col gap-6">
          <div className="hero-reveal flex flex-col gap-4">
            <h1 className="font-serif text-[40px] font-medium leading-[1.12] tracking-[-0.015em] text-ink-primary sm:text-[52px]">
              Gentle dental care in Shahjahanpur
            </h1>
            <p className="max-w-[44ch] text-[17px] leading-[1.6] text-ink-secondary">
              Root canals, permanent dental implants, and family dentistry opposite Old District Hospital.
            </p>
          </div>

          <div className="hero-reveal flex flex-wrap items-center gap-3">
            <Button label="Book appointment" href="#visit" variant="primary" />
            <Button
              label={`Call ${CLINIC.phoneDisplay}`}
              href={CLINIC.phoneHref}
              variant="secondary"
              icon={<Phone size={16} strokeWidth={1.5} />}
            />
          </div>

          <div className="hero-reveal grid grid-cols-1 gap-3 border-t border-hairline pt-6 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Star size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div className="font-medium text-ink-primary tabular-nums">
                  {CLINIC.rating} rating on Google
                </div>
                <div className="text-ink-muted tabular-nums">
                  Based on {CLINIC.reviewCount} patient reviews
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div
                  className="font-medium tabular-nums"
                  style={{ color: status.isOpen ? 'var(--status-open)' : 'var(--status-closed)' }}
                >
                  {status.label}
                </div>
                <div className="text-ink-muted">
                  Bijlipura, Shahjahanpur
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-reveal">
          <figure className="overflow-hidden rounded-panel border border-hairline bg-surface">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/clinic-suite.png`}
              alt="Sunlit dental treatment suite with modern chair and warm wood cabinetry"
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-elevated px-5 py-3.5 text-[13px] text-ink-secondary">
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} strokeWidth={1.5} className="shrink-0 text-ink-muted" />
                {CLINIC.addressLine1}
              </span>
              <span className="text-ink-muted tabular-nums">
                {CLINIC.hoursDays}, {CLINIC.hoursWeekday}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
