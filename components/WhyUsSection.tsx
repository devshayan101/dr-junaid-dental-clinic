'use client';

import React from 'react';
import { ShieldCheck, Star, ExternalLink, Clock } from 'lucide-react';
import { CLINIC } from '@/data/clinic';
import { Button } from '@/components/ui/Primitives';

export function WhyUsSection() {
  return (
    <section className="border-b border-hairline bg-surface py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <div className="overflow-hidden rounded-panel border border-hairline bg-elevated">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/precision-care.png`}
            alt="Precision dental instruments beside a ceramic tooth model in daylight"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-serif text-[32px] font-medium leading-[1.2] text-ink-primary sm:text-[38px]">
              Unrushed care backed by verified patient trust
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
              Patients across Shahjahanpur visit Dr. Junaid Alam Khan for clear diagnosis, sterilised instruments, and calm chairside care without rushed appointments.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <ShieldCheck size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div className="text-[15px] font-medium text-ink-primary">
                  Strict sterilisation
                </div>
                <p className="mt-1 text-sm leading-[1.55] text-ink-secondary">
                  Clean, autoclaved instruments and clear explanation before every procedure.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div className="text-[15px] font-medium text-ink-primary">
                  Open till 9:30 PM
                </div>
                <p className="mt-1 text-sm leading-[1.55] text-ink-secondary">
                  Evening hours Monday through Saturday for working adults and school children.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-hairline bg-elevated p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-control bg-accent-tint text-accent">
                <Star size={18} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[20px] font-medium text-ink-primary tabular-nums">
                  {CLINIC.rating} out of 5.0
                </div>
                <div className="text-sm text-ink-muted tabular-nums">
                  {CLINIC.reviewCount} verified Google reviews
                </div>
              </div>
            </div>

            <Button
              label="Read Google reviews"
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              icon={<ExternalLink size={15} strokeWidth={1.5} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
