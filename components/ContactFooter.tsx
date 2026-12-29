'use client';

import { motion } from 'motion/react';
import { Copy, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC } from '@/data/clinic';

export function ContactFooter({ onToast }: { onToast: (msg: string) => void }) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <>
      <section id="contact" className="py-16 sm:py-20 bg-ivory-100 border-t border-ivory-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-ivory-200 shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <p className="text-sm font-semibold text-gold-700 mb-2">Visit the clinic</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">{CLINIC.name}</h2>
                <p className="text-sm font-semibold text-gold-700 mt-1">{CLINIC.subtitle}</p>
                <p className="text-slate-600 mt-4 leading-relaxed">{CLINIC.address}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <motion.a
                  whileTap={{ scale: 0.96 }}
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-gold-300 text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </motion.a>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(CLINIC.address).then(() => onToast('Clinic address copied'))}
                  className="inline-flex items-center gap-2 bg-ivory-100 hover:bg-ivory-200 text-navy-900 border border-ivory-200 text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Address</span>
                </motion.button>
                <motion.a
                  whileTap={{ scale: 0.96 }}
                  href={`tel:${CLINIC.phoneTel}`}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {CLINIC.phoneDisplay}</span>
                </motion.a>
              </div>
            </div>

            <div className="bg-navy-900 text-white rounded-3xl p-7 sm:p-9 border border-gold-500/30 shadow-sm">
              <p className="text-sm font-semibold text-gold-400 mb-2">Clinic schedule</p>
              <h3 className="font-serif text-3xl font-bold text-white mb-5">Opening Hours</h3>
              <ul className="divide-y divide-white/10 text-sm">
                {days.map((d) => (
                  <li key={d} className="py-2.5 flex justify-between">
                    <span className="text-slate-300">{d}</span>
                    <span className="font-semibold text-white">9:30 AM – 9:30 PM</span>
                  </li>
                ))}
                <li className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Sunday</span>
                  <span className="font-semibold text-amber-300">Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-navy-950 text-slate-400 py-10 border-t border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-navy-800 border border-gold-500 flex items-center justify-center font-serif text-gold-300 font-bold">
              JK
            </div>
            <div>
              <p className="text-white font-semibold">
                {CLINIC.name} — {CLINIC.subtitle}
              </p>
              <p className="text-xs text-slate-400">Opposite Old District Hospital, Bijlipura, Shahjahanpur, UP 242001</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a href="#treatments" className="hover:text-gold-300 transition-colors">Treatments</a>
            <a href="#reviews" className="hover:text-gold-300 transition-colors">Reviews</a>
            <a href="#appointment" className="hover:text-gold-300 transition-colors">Book Visit</a>
          </div>
        </div>
      </footer>

      <motion.a
        href={`https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent('Hello Dr. Junaid Alam Khan, I would like to book an appointment.')}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-3 rounded-full shadow-xl shadow-emerald-900/30"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Clinic</span>
      </motion.a>
    </>
  );
}
