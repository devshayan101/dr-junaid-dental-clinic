'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Gem, ShieldPlus, Smile, Sparkles, Stethoscope } from 'lucide-react';
import { TREATMENTS, TreatmentItem } from '@/data/clinic';

const ICON_MAP = {
  sparkles: Sparkles,
  'shield-plus': ShieldPlus,
  gem: Gem,
  stethoscope: Stethoscope,
  smile: Smile,
};

const CATEGORIES = [
  { id: 'all', label: 'All Treatments' },
  { id: 'implants', label: 'Dental Implants' },
  { id: 'rct', label: 'Painless RCT' },
  { id: 'prosthodontics', label: 'Crowns & Prosthodontics' },
  { id: 'surgery', label: 'Surgery & Family Care' },
] as const;

export function TreatmentsSection({ onSelectTreatment }: { onSelectTreatment: (title: string) => void }) {
  const [filter, setFilter] = useState<string>('all');
  const filtered: TreatmentItem[] =
    filter === 'all' ? TREATMENTS : TREATMENTS.filter((t) => t.category === filter);

  return (
    <section id="treatments" className="py-16 sm:py-24 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-700 mb-2">Specialized treatments</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-navy-900 leading-tight">
              Comprehensive Dental &amp; Implant Solutions
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Filter by clinical specialty or select any treatment to pre-fill your WhatsApp appointment request.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Showing <span className="font-bold text-navy-900">{filtered.length}</span> clinical services
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Treatment categories">
          {CATEGORIES.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  active ? 'text-gold-300' : 'text-slate-700 hover:text-navy-900 bg-white border border-ivory-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="treatment-filter-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-navy-900 -z-0"
                  />
                )}
                <span className="relative z-10">{c.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((t) => {
              const Icon = ICON_MAP[t.icon];
              return (
                <motion.article
                  key={t.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-3xl p-7 border border-ivory-200 shadow-sm hover:shadow-md hover:border-gold-400/60 transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-ivory-100 text-gold-700">
                        {t.tag}
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-navy-900/5 text-navy-900 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 leading-snug mb-2.5">
                      {t.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{t.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-ivory-200 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-gold-700">{t.highlight}</span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onSelectTreatment(t.title)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-navy-900 hover:text-gold-700 transition-colors"
                    >
                      <span>Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
