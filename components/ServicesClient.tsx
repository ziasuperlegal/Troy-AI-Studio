'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Bath,
  PawPrint,
  ArrowRight,
  Ruler,
  Route,
  ShieldCheck,
  Phone,
  CalendarDays,
  ChevronDown,
} from 'lucide-react';
import { SERVICES, FAQ_ITEMS, SITE_INFO, type ServiceItem } from '@/lib/site-data';
import { cn } from '@/lib/utils';

type FilterValue = 'all' | 'grooming' | 'training';

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Services' },
  { value: 'grooming', label: 'Grooming' },
  { value: 'training', label: 'Training' },
];

function badgeToneClasses(tone: ServiceItem['badgeTone']) {
  if (tone === 'aqua') {
    return 'bg-playful-aqua/30 text-light-on-tertiary-container';
  }
  if (tone === 'coral') {
    return 'bg-bubblegum-coral text-light-on-secondary-container';
  }
  return 'bg-sunshine-yellow text-light-on-brand-gold-container';
}

export default function ServicesClient() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const groomingServices = SERVICES.filter((s) => s.category === 'grooming');
  const trainingServices = SERVICES.filter((s) => s.category === 'training');

  const showGrooming = filter === 'all' || filter === 'grooming';
  const showTraining = filter === 'all' || filter === 'training';

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="bg-deep-ocean-teal text-clean-white pt-gutter-lg pb-gutter-xl px-page-margin">
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-sm">
              <MapPin className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.serviceAreaBadge}</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-clean-white text-balance">
            Services &amp; Pricing
          </h1>

          <p className="font-body text-body-lg text-warm-cream text-pretty max-w-prose">
            One-on-one mobile grooming and dog training right at your home. Pick a service below to request a custom quote and check availability.
          </p>

          {/* Category Filter Chips */}
          <div
            className="flex flex-wrap gap-gutter-sm pt-gutter-xs"
            role="group"
            aria-label="Filter services by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    'inline-flex items-center justify-center min-h-[40px] px-gutter-md py-gutter-xs rounded-full font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white',
                    active
                      ? 'bg-sunshine-yellow text-light-on-brand-gold-container'
                      : 'bg-light-primary-container text-clean-white border border-playful-aqua/50 hover:bg-playful-aqua hover:text-light-on-tertiary-container'
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Grooming Section */}
      {showGrooming && (
        <section
          id="grooming"
          className="py-section px-page-margin bg-light-surface scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-ocean-teal text-clean-white shrink-0">
                  <Bath className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  Mobile Grooming
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Calm, cage-free care inside Troy’s self-contained van parked outside your home.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
              {groomingServices.map((service) => (
                <article
                  key={service.slug}
                  className={cn(
                    'h-full bg-light-surface-container-lowest rounded-lg border-2 p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm',
                    service.borderClass
                  )}
                >
                  <header className="flex flex-col gap-gutter-xs">
                    <span
                      className={cn(
                        'self-start font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full',
                        badgeToneClasses(service.badgeTone)
                      )}
                    >
                      {service.badgeLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-deep-ocean-teal">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      <strong className="text-deep-ocean-teal">Who it’s for:</strong>{' '}
                      {service.whoItsFor}
                    </p>
                  </header>
                  <footer className="pt-gutter-xs">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-[48px] px-gutter-md py-gutter-sm rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dog Training Section */}
      {showTraining && (
        <section
          id="training"
          className="py-section px-page-margin bg-light-surface-container-low border-t border-light-outline-variant scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container shrink-0">
                  <PawPrint className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  Dog Training
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                Practical, hands-on coaching in your neighborhood and home environment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {trainingServices.map((service) => (
                <article
                  key={service.slug}
                  className={cn(
                    'h-full bg-clean-white rounded-lg border-2 p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm',
                    service.borderClass
                  )}
                >
                  <header className="flex flex-col gap-gutter-xs">
                    <span
                      className={cn(
                        'self-start font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full',
                        badgeToneClasses(service.badgeTone)
                      )}
                    >
                      {service.badgeLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-deep-ocean-teal">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      <strong className="text-deep-ocean-teal">Who it’s for:</strong>{' '}
                      {service.whoItsFor}
                    </p>
                  </header>
                  <footer className="pt-gutter-xs">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-[48px] px-gutter-md py-gutter-sm rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing & Custom Estimates */}
      <section
        id="pricing"
        className="py-section px-page-margin bg-light-surface border-t border-light-outline-variant"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-deep-ocean-teal text-clean-white rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md shadow-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="self-start font-label text-label-sm text-light-on-brand-gold-container bg-sunshine-yellow px-gutter-sm py-gutter-xs rounded-full">
                Transparent Quotes
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-clean-white text-balance">
                How pricing works
              </h2>
              <p className="font-body text-body-md text-warm-cream text-pretty max-w-prose">
                Every dog is different, so Troy quotes each visit directly—no one-size-fits-all packages or surprise add-ons. Share your dog’s breed, size, coat condition, or training goals and Troy will give you a clear estimate before anything is scheduled.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <div className="bg-light-primary-container rounded-md p-gutter-md border border-playful-aqua/30 flex flex-col gap-gutter-xs">
                <Ruler className="w-[22px] h-[22px] text-sunshine-yellow shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-md text-clean-white">Breed &amp; Size</h3>
                <p className="font-body text-body-sm text-warm-cream">
                  Time in the van scales with coat length, size, and grooming needs.
                </p>
              </div>
              <div className="bg-light-primary-container rounded-md p-gutter-md border border-playful-aqua/30 flex flex-col gap-gutter-xs">
                <Route className="w-[22px] h-[22px] text-sunshine-yellow shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-md text-clean-white">Service Area</h3>
                <p className="font-body text-body-sm text-warm-cream">
                  Serving Scottsdale and the Phoenix metro area by neighborhood route.
                </p>
              </div>
              <div className="bg-light-primary-container rounded-md p-gutter-md border border-playful-aqua/30 flex flex-col gap-gutter-xs">
                <ShieldCheck
                  className="w-[22px] h-[22px] text-sunshine-yellow shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-title text-title-md text-clean-white">No Obligation</h3>
                <p className="font-body text-body-sm text-warm-cream">
                  A request is not a confirmed booking—Troy confirms fit and pricing first.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-gutter-sm pt-gutter-xs">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-playful-aqua text-light-on-tertiary-container font-label text-label-lg whitespace-nowrap shadow-sm transition-colors duration-state-change hover:bg-sunshine-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Call Troy · {SITE_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-clean-white text-deep-ocean-teal border-2 border-clean-white font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
              >
                <CalendarDays className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Request a Custom Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Short FAQ */}
      <section
        id="faq"
        className="py-section px-page-margin bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
              Quick questions
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Coverage, appointment requests, and what helps Troy prepare.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                open={item.defaultOpen}
                className="bg-clean-white rounded-lg border border-light-outline-variant p-gutter-lg"
              >
                <summary className="font-title text-title-md text-deep-ocean-teal cursor-pointer list-none flex items-center justify-between gap-gutter-sm">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="faq-chevron w-5 h-5 text-deep-ocean-teal shrink-0 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </summary>
                <p className="font-body text-body-md text-light-on-surface pt-gutter-sm text-pretty">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
