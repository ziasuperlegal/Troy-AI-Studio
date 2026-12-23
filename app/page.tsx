import Link from 'next/link';
import {
  MapPin,
  Phone,
  CalendarDays,
  Bath,
  PawPrint,
  ArrowRight,
  ClipboardPenLine,
  MessageCircle,
  CalendarCheck,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileActionBar from '@/components/MobileActionBar';
import PageTransition from '@/components/PageTransition';
import BrandImage from '@/components/BrandImage';
import { SITE_INFO } from '@/lib/site-data';

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <PageTransition>
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-deep-ocean-teal text-clean-white pt-gutter-lg pb-gutter-xl px-page-margin">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="md:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-sm">
                    <MapPin className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.serviceAreaBadge}</span>
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-clean-white text-balance">
                  Mobile dog grooming, right at your doorstep.
                </h1>

                <p className="font-body text-body-lg text-warm-cream text-pretty max-w-prose">
                  I’m Troy. I bring grooming and dog training to families in Scottsdale and Phoenix—calm, one-on-one care right outside your home.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-gutter-sm pt-gutter-xs">
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-playful-aqua text-light-on-tertiary-container font-label text-label-lg whitespace-nowrap shadow-sm transition-all duration-state-change ease-out hover:bg-sunshine-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white active:scale-[0.98]"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Call Troy · {SITE_INFO.phoneDisplay}</span>
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-clean-white text-deep-ocean-teal border-2 border-clean-white font-label text-label-lg whitespace-nowrap transition-all duration-state-change ease-out hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-yellow active:scale-[0.98]"
                  >
                    <CalendarDays className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Book an Appointment</span>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-xl bg-playful-aqua p-gutter-xs shadow-md">
                  <BrandImage
                    src={SITE_INFO.heroPhotoUrl}
                    alt="Troy kneeling beside his mobile grooming van with five happy dogs in Scottsdale"
                    className="w-full h-72 sm:h-80 object-cover object-top rounded-lg border-2 border-clean-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Two Clear Paths: Mobile Grooming & Dog Training */}
          <section className="py-section px-page-margin bg-light-surface">
            <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  How can I help your dog?
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  Pick grooming at your curb or hands-on training tailored to your dog’s pace.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
                <Link
                  href="/services#grooming"
                  className="group h-full flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest rounded-lg border-2 border-playful-aqua p-gutter-lg shadow-sm transition-colors duration-state-change ease-out hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-deep-ocean-teal text-clean-white shrink-0">
                        <Bath className="w-[22px] h-[22px]" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="w-5 h-5 text-deep-ocean-teal transition-transform duration-state-change group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-title text-title-lg text-deep-ocean-teal">
                      Mobile Grooming
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface text-pretty">
                      Warm baths, gentle blow-dries, nail trims, and haircuts—all inside a clean, self-contained van parked right outside.
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-deep-ocean-teal inline-flex items-center gap-gutter-xs">
                    Explore grooming services
                  </span>
                </Link>

                <Link
                  href="/services#training"
                  className="group h-full flex flex-col justify-between gap-gutter-md bg-light-surface-container-lowest rounded-lg border-2 border-sunshine-yellow p-gutter-lg shadow-sm transition-colors duration-state-change ease-out hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container shrink-0">
                        <PawPrint className="w-[22px] h-[22px]" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="w-5 h-5 text-deep-ocean-teal transition-transform duration-state-change group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-title text-title-lg text-deep-ocean-teal">
                      Dog Training
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface text-pretty">
                      Obedience basics, leash walking, trick training, advanced work, and behavior modification inquiries.
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-deep-ocean-teal inline-flex items-center gap-gutter-xs">
                    Explore training services
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* How to Get Started + Booking Callout */}
          <section
            id="booking"
            className="py-section px-page-margin bg-light-surface-container-low border-y border-light-outline-variant"
          >
            <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  How to get started
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  Three quick steps—no confusing packages or automated guesswork.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <div className="bg-clean-white rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-playful-aqua text-light-on-tertiary-container shrink-0">
                    <ClipboardPenLine className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-deep-ocean-teal">
                    Tell Troy about your dog
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    Share your dog’s name, breed or size, ZIP code, and whether you need grooming or training.
                  </p>
                </div>

                <div className="bg-clean-white rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-deep-ocean-teal">
                    Confirm fit &amp; availability
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    Troy personally follows up by phone or email to make sure the service is a great fit for your dog.
                  </p>
                </div>

                <div className="bg-clean-white rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-bubblegum-coral text-light-on-secondary-container shrink-0">
                    <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-deep-ocean-teal">
                    Schedule your visit
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    Once confirmed, Troy rolls up to your Scottsdale or Phoenix home at your agreed time.
                  </p>
                </div>
              </div>

              {/* Booking Link Callout */}
              <div className="bg-deep-ocean-teal text-clean-white rounded-xl p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-clean-white">
                    Ready to request a visit?
                  </h3>
                  <p className="font-body text-body-md text-warm-cream text-pretty">
                    Submitting a request starts the conversation—it is not a confirmed booking until Troy follows up.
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

          {/* My Work Preview & Meet Troy */}
          <section className="py-section px-page-margin bg-light-surface">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="p-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
                    <div>
                      <h2 className="font-title text-title-lg text-deep-ocean-teal">
                        See My Work
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Real dogs from Scottsdale &amp; Phoenix
                      </p>
                    </div>
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-playful-aqua text-light-on-tertiary-container font-label text-label-sm shrink-0">
                      Gallery
                    </span>
                  </div>
                  <div className="px-gutter-lg">
                    <BrandImage
                      src={SITE_INFO.heroPhotoUrl}
                      alt="Troy working with five dogs outside his mobile grooming van"
                      className="w-full h-56 object-cover object-bottom rounded-md"
                    />
                  </div>
                  <div className="p-gutter-lg pt-gutter-md">
                    <p className="font-body text-body-md text-light-on-surface text-pretty">
                      Browse grooming cuts and training sessions with local dogs from Scottsdale, Paradise Valley, and Phoenix.
                    </p>
                  </div>
                </div>
                <div className="px-gutter-lg pb-gutter-lg">
                  <Link
                    href="/my-work"
                    className="inline-flex items-center gap-gutter-xs min-h-[48px] px-gutter-md rounded-full bg-light-surface-container-low text-deep-ocean-teal border border-light-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span>Open My Work Gallery</span>
                    <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <div className="inline-flex items-center justify-center p-gutter-xs rounded-xl bg-deep-ocean-teal shadow-sm border border-clean-white shrink-0">
                      <BrandImage
                        src={SITE_INFO.logoUrl}
                        alt="Troy's What Up Dog mascot logo"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    </div>
                    <div>
                      <h2 className="font-title text-title-lg text-deep-ocean-teal">
                        Meet {SITE_INFO.ownerName}
                      </h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {SITE_INFO.ownerRole}
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    I got my start at Applewood Kennels and worked in Houston, Seattle, Paradise Valley, and Phoenix before bringing calm, one-on-one mobile grooming directly to local families.
                  </p>
                </div>

                <div className="flex flex-wrap gap-gutter-sm">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-gutter-xs min-h-[48px] px-gutter-lg rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span>Meet Troy</span>
                    <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </section>
        </main>
      </PageTransition>

      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
