import React from 'react';
import { CLINIC } from '@/data/clinic';

export function ContactFooter() {
  return (
    <footer className="border-t border-hairline bg-surface py-10">
      <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
        <div>
          <div className="font-serif text-[20px] font-medium text-ink-primary">
            {CLINIC.name}
          </div>
          <div className="mt-1 text-sm text-ink-secondary">
            {CLINIC.subtitle}
          </div>
          <div className="mt-2 text-sm text-ink-muted">
            {CLINIC.addressLine1}, {CLINIC.addressLine2}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-ink-secondary">
          <a href="#treatments" className="hover:text-ink-primary">
            Treatments
          </a>
          <a href="#guides" className="hover:text-ink-primary">
            Patient guides
          </a>
          <a href="#questions" className="hover:text-ink-primary">
            Questions
          </a>
          <a href={CLINIC.phoneHref} className="font-medium text-ink-primary tabular-nums">
            {CLINIC.phoneDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
