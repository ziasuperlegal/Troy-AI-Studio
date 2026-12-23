'use client';

import Link from 'next/link';
import { Phone, CalendarDays, ClipboardPenLine } from 'lucide-react';
import { SITE_INFO } from '@/lib/site-data';

interface MobileActionBarProps {
  mode?: 'default' | 'contact';
}

export default function MobileActionBar({ mode = 'default' }: MobileActionBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-clean-white border-t-2 border-deep-ocean-teal px-page-margin py-2 shadow-lg">
      <div className="grid grid-cols-2 gap-gutter-sm">
        <a
          href={SITE_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          <span>Call Troy</span>
        </a>

        {mode === 'contact' ? (
          <a
            href="#appointment-request-form"
            className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-lg whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ClipboardPenLine className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Request Form</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-lg whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <CalendarDays className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span>Book Visit</span>
          </Link>
        )}
      </div>
    </div>
  );
}
