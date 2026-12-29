'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TreatmentsSection } from '@/components/TreatmentsSection';
import { WhyUsSection } from '@/components/WhyUsSection';
import { GuidesSection } from '@/components/GuidesSection';
import { FaqSection } from '@/components/FaqSection';
import { AppointmentSection } from '@/components/AppointmentSection';
import { ContactFooter } from '@/components/ContactFooter';

export default function HomePage() {
  const [selectedTreatment, setSelectedTreatment] = useState('');

  return (
    <div className="min-h-screen bg-canvas text-ink-primary">
      <Navbar />
      <main>
        <HeroSection />
        <TreatmentsSection onSelectTreatment={setSelectedTreatment} />
        <WhyUsSection />
        <GuidesSection />
        <FaqSection />
        <AppointmentSection preselectedTreatment={selectedTreatment} />
      </main>
      <ContactFooter />
    </div>
  );
}
