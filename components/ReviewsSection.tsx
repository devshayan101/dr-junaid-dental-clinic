'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { REVIEWS } from '@/data/clinic';

const FILTERS = [
  { id: 'all', label: 'All Reviews' },
  { id: 'rct', label: 'Painless RCT' },
  { id: 'care', label: 'Doctor & Staff' },
  { id: 'value', label: 'Value' },
] as const;

export function ReviewsSection() {
  const [filter, setFilter] = useState<string>('all');
  const list = filter === 'all' ? REVIEWS : REVIEWS.filter((r) => r.tag === filter);

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-gold-700 mb-2">Verified Google reviews</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-navy-900 leading-tight">
              Rated 5.0★ by 281+ Local Families
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    active ? 'text-gold-300' : 'text-slate-700 bg-white border border-ivory-200 hover:text-navy-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="review-filter-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-navy-900 -z-0"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((r) => (
              <motion.article
                key={r.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="bg-white rounded-3xl p-7 border border-ivory-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gold-500 tracking-widest text-base">★★★★★</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-ivory-100 text-slate-600">
                      {r.label}
                    </span>
                  </div>
                  <p className="font-serif text-xl sm:text-2xl italic text-navy-900 leading-snug mb-6">
                    “{r.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Verified Patient · Shahjahanpur</span>
                  <span className="text-emerald-700">✓ Google 5.0★</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
