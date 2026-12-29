'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { CLINIC, GUIDE_PILLARS } from '@/data/clinic';
import { Button } from '@/components/ui/Primitives';

export function GuidesSection() {
  const [selectedId, setSelectedId] = useState(GUIDE_PILLARS[0].id);
  const pillar = GUIDE_PILLARS.find((p) => p.id === selectedId) ?? GUIDE_PILLARS[0];

  const whatsappUrl = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dr. Junaid Alam Khan's clinic, I have a question regarding ${pillar.whatsappTopic}.`
  )}`;

  return (
    <section id="guides" className="border-b border-hairline py-16 lg:py-20">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="max-w-[58ch]">
          <h2 className="font-serif text-[32px] font-medium leading-[1.2] text-ink-primary sm:text-[38px]">
            Patient guides for common treatments
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
            Straightforward answers to the questions Shahjahanpur patients ask most before scheduling an implant, root canal, or gum checkup.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <div
            role="tablist"
            aria-label="Patient guide topics"
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {GUIDE_PILLARS.map((item) => {
              const isSelected = item.id === pillar.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`shrink-0 rounded-control border px-4 py-3 text-left text-[15px] font-medium transition-[background-color,border-color,color] duration-[160ms] ${
                    isSelected
                      ? 'border-accent bg-accent-tint text-accent'
                      : 'border-hairline bg-elevated text-ink-secondary hover:border-strong hover:text-ink-primary'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-panel border border-hairline bg-elevated p-6 sm:p-8"
            >
              <div className="text-sm text-ink-muted">{pillar.intentNote}</div>
              <h3 className="mt-1 font-serif text-[26px] font-medium leading-[1.25] text-ink-primary">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.65] text-ink-secondary">
                {pillar.intro}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-3">
                {pillar.points.map((pt) => (
                  <div key={pt.heading}>
                    <h4 className="text-[15px] font-medium text-ink-primary">
                      {pt.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-[1.6] text-ink-secondary">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                <Button
                  label="Ask on WhatsApp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                  icon={<MessageCircle size={15} strokeWidth={1.5} />}
                />
                <Button label="Book consultation" href="#visit" variant="secondary" size="sm" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
