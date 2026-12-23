'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PawPrint, CalendarDays } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import BrandImage from '@/components/BrandImage';
import { NAV_ITEMS, SITE_INFO } from '@/lib/site-data';
import { cn } from '@/lib/utils';

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-30 bg-deep-ocean-teal text-clean-white border-b border-playful-aqua/30 shadow-sm">
      <div className="max-w-5xl mx-auto px-page-margin py-gutter-sm flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand lockup */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-gutter-sm rounded-lg p-gutter-xs transition-opacity duration-state-change ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow shrink-0"
        >
          <BrandImage
            src={SITE_INFO.logoUrl}
            alt="Troy's What Up Dog logo"
            className="w-10 h-10 md:w-11 md:h-11 rounded-md object-cover bg-deep-ocean-teal border-2 border-clean-white shrink-0"
          />
          <span className="flex flex-col">
            <span className="font-headline text-title-md text-clean-white leading-tight whitespace-nowrap">
              {SITE_INFO.brandName}
            </span>
            <span className="font-label text-label-sm text-warm-cream whitespace-nowrap">
              {SITE_INFO.serviceArea}
            </span>
          </span>
        </Link>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Desktop primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'font-label text-label-lg whitespace-nowrap shrink-0 pb-0.5 transition-colors duration-state-change border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow rounded-sm',
                  active
                    ? 'text-sunshine-yellow border-sunshine-yellow'
                    : 'text-clean-white border-transparent hover:text-warm-cream hover:border-playful-aqua'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Desktop primary CTA + Mobile drawer toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center gap-gutter-xs min-h-[42px] px-5 py-2 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-lg whitespace-nowrap shrink-0 shadow-sm transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white"
          >
            <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Visit</span>
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary-container text-clean-white border border-playful-aqua/40 transition-colors duration-state-change ease-out hover:bg-playful-aqua hover:text-light-on-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
          >
            {menuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Primary navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
            className="md:hidden bg-deep-ocean-teal border-t border-playful-aqua/30 px-page-margin py-gutter-md"
          >
            <ul className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'flex items-center justify-between min-h-[48px] px-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change',
                        active
                          ? 'bg-light-primary-container text-sunshine-yellow'
                          : 'text-clean-white hover:bg-light-primary-container'
                      )}
                    >
                      <span>{item.mobileLabel}</span>
                      {active && (
                        <PawPrint className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/contact"
                  aria-current={isActive('/contact') ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center justify-between min-h-[48px] px-gutter-md rounded-md font-label text-label-lg transition-colors duration-state-change',
                    isActive('/contact')
                      ? 'bg-light-primary-container text-sunshine-yellow'
                      : 'text-clean-white hover:bg-light-primary-container'
                  )}
                >
                  <span>Request an Appointment</span>
                  {isActive('/contact') && (
                    <PawPrint className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  )}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
