'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Clock, Copy, ExternalLink, MapPin, MessageCircle, PhoneCall, X } from 'lucide-react';
import { CLINIC, TIME_SLOTS, TREATMENTS } from '@/data/clinic';

function nextOpenDateIso() {
  const d = new Date();
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function AppointmentSection({
  selectedTreatment,
  onToast,
}: {
  selectedTreatment: string;
  onToast: (msg: string) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0].title);
  const [date, setDate] = useState(nextOpenDateIso);
  const [slot, setSlot] = useState(TIME_SLOTS[0].value);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (selectedTreatment) setTreatment(selectedTreatment);
  }, [selectedTreatment]);

  const isSunday = (() => {
    if (!date) return false;
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 0;
  })();

  const message =
    `Namaste Dr. Junaid Alam Khan,
I would like to book an appointment at ${CLINIC.subtitle}:
` +
    `• Patient: ${name.trim() || '[Patient Name]'}
` +
    `• Phone: ${phone.trim() || '[Mobile Number]'}
` +
    `• Treatment: ${treatment}
` +
    `• Date: ${date}
` +
    `• Preferred Slot: ${slot}` +
    (notes.trim() ? `
• Notes: ${notes.trim()}` : '');

  const waUrl = `https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent(message)}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (isSunday) {
      setError('The clinic is closed on Sundays. Please choose a Monday–Saturday date.');
      return;
    }
    setError('');
    setModalOpen(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  function handleCopy() {
    navigator.clipboard?.writeText(message).then(() => onToast('Booking details copied to clipboard'));
  }

  return (
    <section id="appointment" className="py-16 sm:py-24 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-semibold text-gold-400">Direct WhatsApp booking</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              Book Your Visit in One Tap
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Choose your treatment, date, and time slot. Your request opens directly in WhatsApp for instant confirmation from Dr. Junaid&apos;s clinic desk.
            </p>

            <div className="glass-dark rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Clinic Hours</p>
                  <p className="text-xs text-slate-300">Monday – Saturday: 9:30 AM – 9:30 PM · Sunday: Closed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Landmark</p>
                  <p className="text-xs text-slate-300">Anta Chauraha Rd, Opposite Old District Hospital, Bijlipura</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-gold-400 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white">Direct Clinic Number</p>
                  <p className="text-xs text-slate-300">{CLINIC.phoneDisplay} (Call or WhatsApp)</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-950/90 border border-gold-500/25 p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gold-300">Live WhatsApp message preview</span>
                <span className="text-xs text-emerald-400 font-medium">To: {CLINIC.phoneDisplay}</span>
              </div>
              <pre className="text-xs text-slate-300 whitespace-pre-wrap font-sans leading-relaxed">{message}</pre>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-white text-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="patient-name" className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Patient full name *
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Rahul Verma"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="patient-phone" className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Mobile number *
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 9876543210"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="treatment-select" className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Treatment needed
                  </label>
                  <select
                    id="treatment-select"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="visit-date" className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Preferred date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    min={nextOpenDateIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
                  />
                  {isSunday && (
                    <p className="text-xs text-amber-700 font-medium mt-1">
                      Clinic is closed on Sundays. Please pick Mon–Sat.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-600 mb-2">Preferred time slot</span>
                <div className="grid grid-cols-3 gap-2.5">
                  {TIME_SLOTS.map((s) => {
                    const active = slot === s.value;
                    return (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setSlot(s.value)}
                        className={`relative rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-center transition-colors ${
                          active ? 'text-gold-300' : 'text-slate-700 border border-slate-300 bg-slate-50 hover:border-navy-900'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="active-slot-pill"
                            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                            className="absolute inset-0 rounded-xl bg-navy-900 border-2 border-gold-500"
                          />
                        )}
                        <span className="relative z-10 block">{s.label}</span>
                        <span className="relative z-10 block text-[11px] font-normal opacity-80">{s.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="patient-notes" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Symptoms or notes (optional)
                </label>
                <textarea
                  id="patient-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Tooth sensitivity on upper right molar, first-time visit..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:bg-white transition-colors"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold text-base py-4 rounded-xl shadow-lg shadow-emerald-600/25"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Appointment on WhatsApp</span>
              </motion.button>
              <p className="text-center text-xs text-slate-500">
                Opens WhatsApp directly with Dr. Junaid&apos;s clinic ({CLINIC.phoneDisplay}). Zero middlemen or booking fees.
              </p>
            </form>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-navy-900 rounded-3xl max-w-md w-full p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <button type="button" onClick={() => setModalOpen(false)} aria-label="Close" className="text-slate-400 hover:text-navy-900 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold text-navy-900">Appointment Ready</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Your booking summary is ready for WhatsApp. Open it again or copy the details below.
                </p>
              </div>
              <pre className="bg-ivory-100 border border-ivory-200 rounded-2xl p-4 text-xs text-navy-900 whitespace-pre-wrap font-sans leading-relaxed">
                {message}
              </pre>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-3 rounded-xl transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-gold-300 text-sm font-semibold py-3 rounded-xl transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Details</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
