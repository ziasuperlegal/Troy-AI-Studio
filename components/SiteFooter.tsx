'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Camera, ThumbsUp, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import BrandImage from '@/components/BrandImage';
import { SITE_INFO } from '@/lib/site-data';
import { cn } from '@/lib/utils';

type InfoModalType = 'privacy' | 'accessibility' | null;

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/my-work', label: 'My Work' },
  { href: '/contact', label: 'Contact' },
] as const;

export default function SiteFooter() {
  const pathname = usePathname();
  const [modal, setModal] = useState<InfoModalType>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <footer className="bg-deep-ocean-teal text-clean-white pt-gutter-xl pb-24 md:pb-gutter-xl px-page-margin border-t-4 border-playful-aqua">
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            {/* Logo & Contact Block */}
            <div className="inline-flex items-center gap-gutter-md">
              <BrandImage
                src={SITE_INFO.logoUrl}
                alt="Troy's What Up Dog logo"
                className="w-16 h-16 rounded-lg object-cover border-2 border-clean-white shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-lg text-clean-white">
                  {SITE_INFO.brandName}
                </span>
                <span className="font-body text-body-sm text-warm-cream">
                  {SITE_INFO.serviceArea}
                </span>
                <a
                  href={SITE_INFO.phoneHref}
                  className="font-mono text-mono-md text-clean-white underline hover:text-warm-cream tabular-nums"
                >
                  {SITE_INFO.phoneIntlDisplay}
                </a>
              </div>
            </div>

            {/* External Links */}
            <div className="flex flex-wrap gap-gutter-sm">
              <a
                href={SITE_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-primary-container text-clean-white border border-playful-aqua/40 font-label text-label-sm whitespace-nowrap transition-colors duration-state-change hover:bg-playful-aqua hover:text-light-on-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
              >
                <Globe className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Website</span>
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-primary-container text-clean-white border border-playful-aqua/40 font-label text-label-sm whitespace-nowrap transition-colors duration-state-change hover:bg-playful-aqua hover:text-light-on-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
              >
                <Camera className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md rounded-full bg-light-primary-container text-clean-white border border-playful-aqua/40 font-label text-label-sm whitespace-nowrap transition-colors duration-state-change hover:bg-playful-aqua hover:text-light-on-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
              >
                <ThumbsUp className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-playful-aqua/30 flex flex-wrap items-center justify-between gap-gutter-md text-warm-cream">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-gutter-md">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'font-label text-label-sm transition-colors duration-state-change whitespace-nowrap',
                    isActive(link.href)
                      ? 'text-clean-white underline'
                      : 'text-warm-cream hover:text-sunshine-yellow'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-wrap gap-gutter-md">
              <button
                type="button"
                onClick={() => setModal('privacy')}
                className="font-label text-label-sm underline hover:text-sunshine-yellow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow rounded-sm"
              >
                Privacy Notice
              </button>
              <button
                type="button"
                onClick={() => setModal('accessibility')}
                className="font-label text-label-sm underline hover:text-sunshine-yellow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow rounded-sm"
              >
                Accessibility
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy & Accessibility Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setModal(null)}
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-page-margin"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="footer-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-clean-white text-light-on-surface rounded-xl border-2 border-playful-aqua p-gutter-lg shadow-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-sm">
                <h2
                  id="footer-modal-title"
                  className="font-headline text-headline-md text-deep-ocean-teal"
                >
                  {modal === 'privacy' ? 'Privacy Notice' : 'Accessibility Statement'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  aria-label="Close dialog"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-deep-ocean-teal hover:bg-warm-cream transition-colors shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {modal === 'privacy' ? (
                <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <p>
                    Information you enter on the appointment request form is used solely to review service fit, prepare an estimate, and follow up regarding your dog&apos;s grooming or training visit in Scottsdale or Phoenix.
                  </p>
                  <p className="text-light-on-surface-variant text-body-sm">
                    Troy&apos;s What Up Dog does not sell or share your contact details with third-party advertisers. Recent requests submitted on this browser are stored locally on your device for your convenience.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface">
                  <p>
                    This site is built for clear readability, keyboard navigation, visible focus states, high color contrast, and generous touch targets on mobile devices.
                  </p>
                  <p className="text-light-on-surface-variant text-body-sm">
                    If you prefer to arrange your visit by phone or need any accommodation, please call Troy directly at{' '}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-deep-ocean-teal underline font-mono"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setModal(null)}
                className="self-end inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
