'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TreatmentsSection } from '@/components/TreatmentsSection';
import { WhyUsSection } from '@/components/WhyUsSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { AppointmentSection } from '@/components/AppointmentSection';
import { FaqSection } from '@/components/FaqSection';
import { ContactFooter } from '@/components/ContactFooter';

export default function HomePage() {
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  }

  function handleSelectTreatment(title: string) {
    setSelectedTreatment(title);
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Selected "${title}" in booking form`);
  }

  return (
    <div id="top">
      <Navbar />
      <main>
        <HeroSection />
        <TreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <WhyUsSection />
        <ReviewsSection />
        <AppointmentSection selectedTreatment={selectedTreatment} onToast={showToast} />
        <FaqSection />
        <ContactFooter onToast={showToast} />
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-gold-300 border border-gold-500/50 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
