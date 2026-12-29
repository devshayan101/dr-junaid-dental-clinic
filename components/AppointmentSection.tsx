'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import { CLINIC, TREATMENTS } from '@/data/clinic';
import { Button, SelectInput, TextInput } from '@/components/ui/Primitives';

export function AppointmentSection({
  preselectedTreatment,
}: {
  preselectedTreatment: string;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [slot, setSlot] = useState('Evening (5:00 PM to 9:30 PM)');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello Dr. Junaid Alam Khan's clinic,`,
      `I would like to book an appointment.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Treatment: ${treatment}`,
      `Preferred time: ${slot}`,
    ].join('\n');
    const url = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="visit" className="py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-serif text-[32px] font-medium leading-[1.2] text-ink-primary sm:text-[38px]">
              Visit the clinic or book on WhatsApp
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-secondary">
              Send your preferred time slot to confirm your appointment directly with the clinic desk.
            </p>
          </div>

          <div className="flex flex-col gap-5 border-t border-hairline pt-6 text-[15px]">
            <div className="flex items-start gap-3">
              <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div className="font-medium text-ink-primary">Address</div>
                <div className="mt-0.5 text-ink-secondary">{CLINIC.addressLine1}</div>
                <div className="text-ink-secondary">{CLINIC.addressLine2}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <div className="font-medium text-ink-primary">Phone and WhatsApp</div>
                <a
                  href={CLINIC.phoneHref}
                  className="mt-0.5 inline-block text-accent tabular-nums hover:text-accent-hover"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              <div className="w-full max-w-[300px]">
                <div className="font-medium text-ink-primary">Clinic hours</div>
                <dl className="mt-1.5 space-y-1 text-sm tabular-nums">
                  <div className="flex justify-between gap-4 text-ink-secondary">
                    <dt>Monday to Saturday</dt>
                    <dd>9:30 AM to 9:30 PM</dd>
                  </div>
                  <div className="flex justify-between gap-4 text-ink-muted">
                    <dt>Sunday</dt>
                    <dd>Closed</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button
              label="Open in Google Maps"
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              icon={<ExternalLink size={15} strokeWidth={1.5} />}
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-panel border border-hairline bg-elevated p-6 sm:p-8"
        >
          <div>
            <h3 className="font-serif text-[24px] font-medium text-ink-primary">
              Request an appointment
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Opens a pre-filled WhatsApp message to {CLINIC.phoneDisplay}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextInput
              id="patient-name"
              label="Full name"
              value={name}
              onChange={setName}
              placeholder="Your name"
              isRequired
            />
            <TextInput
              id="patient-phone"
              label="Mobile number"
              type="tel"
              value={phone}
              onChange={setPhone}
              placeholder="10-digit number"
              isRequired
            />
          </div>

          <SelectInput
            id="treatment-select"
            label="Treatment needed"
            value={treatment}
            onChange={setTreatment}
            options={TREATMENTS.map((t) => ({ value: t.name, label: t.name }))}
          />

          <SelectInput
            id="slot-select"
            label="Preferred time"
            value={slot}
            onChange={setSlot}
            options={[
              { value: 'Morning (9:30 AM to 1:30 PM)', label: 'Morning (9:30 AM to 1:30 PM)' },
              { value: 'Afternoon (2:00 PM to 5:00 PM)', label: 'Afternoon (2:00 PM to 5:00 PM)' },
              { value: 'Evening (5:00 PM to 9:30 PM)', label: 'Evening (5:00 PM to 9:30 PM)' },
            ]}
          />

          <div className="pt-1">
            <Button
              type="submit"
              label="Continue on WhatsApp"
              variant="primary"
              isFullWidth
              icon={<MessageCircle size={16} strokeWidth={1.5} />}
            />
          </div>

          {submittedUrl && (
            <div
              role="status"
              className="rounded-control border border-hairline bg-surface px-4 py-3 text-sm text-ink-secondary"
            >
              WhatsApp message prepared. If it did not open automatically,{' '}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline"
              >
                open WhatsApp directly
              </a>
              .
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
