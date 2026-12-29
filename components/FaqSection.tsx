'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '@/data/clinic';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="questions" className="border-b border-hairline bg-surface py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <h2 className="font-serif text-[32px] font-medium leading-[1.2] text-ink-primary sm:text-[38px]">
            Common questions
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
            Practical details on clinic hours, directions in Bijlipura, and preparing for your visit.
          </p>
        </div>

        <div className="divide-y divide-[color:var(--border-hairline)] border-y border-hairline">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-medium text-ink-primary transition-[color] duration-[160ms] hover:text-accent"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 text-ink-muted transition-transform duration-[180ms] ${
                      isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="pb-5 pr-8 text-[15px] leading-[1.65] text-ink-secondary"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
