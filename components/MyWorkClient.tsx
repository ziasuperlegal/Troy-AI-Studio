'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Camera,
  MapPin,
  ArrowRight,
  CalendarDays,
  Phone,
  X,
  Maximize2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import BrandImage from '@/components/BrandImage';
import {
  GALLERY_ITEMS,
  SITE_INFO,
  type GalleryItem,
  type ServiceCategory,
} from '@/lib/site-data';
import { cn } from '@/lib/utils';

type GalleryFilter = 'all' | ServiceCategory;

const FILTER_OPTIONS: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'All Photos' },
  { value: 'grooming', label: 'Grooming' },
  { value: 'training', label: 'Training' },
];

export default function MyWorkClient() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="bg-deep-ocean-teal text-clean-white pt-gutter-lg pb-gutter-xl px-page-margin">
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-sm">
              <Camera className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Scottsdale &amp; Phoenix Dogs</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-clean-white text-balance">
            My Work Gallery
          </h1>

          <p className="font-body text-body-lg text-warm-cream text-pretty max-w-prose">
            Fresh baths, comfort trims, and neighborhood leash training with calm, one-on-one care right outside your door.
          </p>

          <div
            className="flex flex-wrap gap-gutter-sm pt-gutter-xs"
            role="group"
            aria-label="Filter gallery by category"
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

      {/* Gallery Grid */}
      <section className="py-section px-page-margin bg-light-surface">
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            {visibleItems.map((item, idx) => {
              const isFeatured = filter === 'all' && idx === 0;
              return (
                <article
                  key={item.id}
                  className={cn(
                    'group bg-light-surface-container-lowest rounded-xl border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-playful-aqua',
                    isFeatured && 'sm:col-span-2'
                  )}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      aria-label={`Inspect photo: ${item.title}`}
                      className="relative block w-full overflow-hidden bg-light-surface-variant cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
                    >
                      <BrandImage
                        src={item.imageSrc}
                        alt={item.alt}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        className={cn(
                          'w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]',
                          isFeatured ? 'h-64 sm:h-80' : 'h-60',
                          item.objectPosition ?? 'object-center'
                        )}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-deep-ocean-teal/85 text-clean-white shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                      <h2 className="font-title text-title-lg text-deep-ocean-teal">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface text-pretty">
                        {item.caption}
                      </p>
                    </div>
                  </div>

                  <div className="px-gutter-md pb-gutter-md pt-gutter-xs">
                    <Link
                      href={`/contact?service=${item.serviceSlug}`}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-deep-ocean-teal hover:text-light-primary-container underline underline-offset-4"
                    >
                      <span>Request a similar visit</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom CTA Banner */}
          <div className="bg-deep-ocean-teal text-clean-white rounded-xl p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-clean-white">
                Want to book a calm visit for your dog?
              </h2>
              <p className="font-body text-body-md text-warm-cream text-pretty">
                Call Troy directly or send a quick request with your dog’s breed, size, and ZIP code.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-gutter-sm shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-lg whitespace-nowrap shadow-sm transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white"
              >
                <CalendarDays className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Request an Appointment</span>
              </Link>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container text-clean-white border border-playful-aqua font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-playful-aqua hover:text-light-on-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Call Troy</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-page-margin"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-clean-white rounded-xl overflow-hidden border-2 border-playful-aqua shadow-xl flex flex-col"
            >
              <div className="relative bg-light-surface-variant">
                <BrandImage
                  src={activeItem.imageSrc}
                  alt={activeItem.alt}
                  className={cn(
                    'w-full max-h-[60vh] object-cover',
                    activeItem.objectPosition ?? 'object-center'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close photo preview"
                  className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-ocean-teal text-clean-white shadow-md hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
                  <span>{activeItem.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.location}</span>
                </div>
                <h2
                  id="lightbox-title"
                  className="font-headline text-headline-md text-deep-ocean-teal"
                >
                  {activeItem.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {activeItem.caption}
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  <Link
                    href={`/contact?service=${activeItem.serviceSlug}`}
                    onClick={() => setActiveItem(null)}
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container transition-colors"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-light-surface-container-low text-deep-ocean-teal border border-light-outline-variant font-label text-label-lg hover:bg-warm-cream transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
