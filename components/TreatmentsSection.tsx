'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TREATMENTS, TreatmentItem } from '@/data/clinic';

const CATEGORIES: { id: 'all' | TreatmentItem['category']; label: string }[] = [
  { id: 'all', label: 'All treatments' },
  { id: 'implants', label: 'Implants' },
  { id: 'root-canal', label: 'Root canal' },
  { id: 'preventive', label: 'Preventive' },
  { id: 'family', label: 'Family' },
];

export function TreatmentsSection({
  onSelectTreatment,
}: {
  onSelectTreatment: (treatmentName: string) => void;
}) {
  const [active, setActive] = useState<'all' | TreatmentItem['category']>('all');

  const visible =
    active === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === active);

  return (
    <section id="treatments" className="border-b border-hairline py-16 lg:py-20">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
          <div className="max-w-[56ch]">
            <h2 className="font-serif text-[32px] font-medium leading-[1.2] text-ink-primary sm:text-[38px]">
              Clinical treatments tailored to comfort
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-ink-secondary">
              From single-tooth implants to gentle root canals and routine cleanings, every visit starts with a plain explanation of your options.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter treatments"
            className="flex flex-wrap gap-1 border-b border-hairline pb-1"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = active === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActive(cat.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-[color] duration-[160ms] ${
                    isSelected
                      ? 'text-accent'
                      : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  {cat.label}
                  {isSelected && (
                    <motion.span
                      layoutId="treatment-tab-underline"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-2 -bottom-[5px] h-[2px] bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-hairline pt-8 md:grid-cols-2"
          >
            {visible.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 border-b border-hairline pb-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[18px] font-medium text-ink-primary">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-[13px] text-ink-muted">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-ink-muted">{item.visitNote}</span>
                  <a
                    href="#visit"
                    onClick={() => onSelectTreatment(item.name)}
                    className="font-medium text-accent transition-[color] duration-[160ms] hover:text-accent-hover"
                  >
                    Request visit
                  </a>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
