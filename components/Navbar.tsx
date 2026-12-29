'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC } from '@/data/clinic';
import { Button } from '@/components/ui/Primitives';
import { useMotionPreference } from '@/components/MotionProvider';

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#guides', label: 'Patient guides' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Visit' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isReduced, toggleReduced } = useMotionPreference();

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-6 py-4">
        <a href="#top" className="flex flex-col">
          <span className="font-serif text-[20px] font-medium leading-tight text-ink-primary">
            {CLINIC.name}
          </span>
          <span className="text-[13px] text-ink-muted">
            {CLINIC.subtitle}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-ink-secondary transition-[color] duration-[160ms] hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleReduced}
            aria-pressed={isReduced}
            className="rounded-control border border-hairline bg-elevated px-3 py-2 text-[13px] text-ink-secondary transition-[border-color,color] duration-[160ms] hover:border-strong hover:text-ink-primary"
          >
            {isReduced ? 'Motion: reduced' : 'Motion: full'}
          </button>
          <Button label="Book visit" href="#visit" size="sm" />
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-hairline text-ink-primary md:hidden"
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-hairline bg-canvas px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 text-[15px] text-ink-secondary hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={toggleReduced}
                className="rounded-control border border-hairline bg-elevated px-3 py-2 text-[13px] text-ink-secondary"
              >
                {isReduced ? 'Motion: reduced' : 'Motion: full'}
              </button>
              <Button label="Book visit" href="#visit" size="sm" onClick={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
