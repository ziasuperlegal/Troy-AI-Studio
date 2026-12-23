import type { Metadata } from 'next';
import Link from 'next/link';
import {
  User,
  Phone,
  CalendarDays,
  Compass,
  PawPrint,
  Building2,
  Sun,
  Home,
  Heart,
  Sparkles,
  Bath,
  Wind,
  ShieldCheck,
  Scissors,
  ArrowRight,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileActionBar from '@/components/MobileActionBar';
import PageTransition from '@/components/PageTransition';
import BrandImage from '@/components/BrandImage';
import { SITE_INFO } from '@/lib/site-data';

export const metadata: Metadata = {
  title: "Meet the Groomers — Troy's What Up Dog",
  description:
    'Meet Troy Alwood, owner-operated mobile dog groomer and trainer serving Scottsdale and Phoenix, AZ.',
};

const VAN_FEATURES = [
  {
    icon: Bath,
    label: 'Self-contained warm water tub',
    detail: 'Fresh, temperature-controlled rinse right at your curb.',
  },
  {
    icon: Scissors,
    label: 'Hydraulic grooming table',
    detail: 'Steady, non-slip footing sized for small pups and big dogs.',
  },
  {
    icon: Wind,
    label: 'Quiet, gentle blow-dry',
    detail: 'Calm airflow pacing without noisy salon dryer walls.',
  },
  {
    icon: ShieldCheck,
    label: 'Sanitized between every dog',
    detail: 'Clean towels, disinfected tools, and zero crate banks.',
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <PageTransition>
        <main className="flex-1">
          {/* Hero: Meet Troy Alwood */}
          <section className="bg-deep-ocean-teal text-clean-white pt-gutter-lg pb-gutter-xl px-page-margin">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="md:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-sm">
                    <User className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span>Owner-Operated · Scottsdale &amp; Phoenix</span>
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-clean-white text-balance">
                  Meet {SITE_INFO.ownerName}
                </h1>

                <p className="font-body text-body-lg text-warm-cream text-pretty max-w-prose">
                  Owner, lead groomer, and dog trainer. When you book with What Up Dog, you’re working directly with me—never a rotating salon staff.
                </p>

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
                    <span>Request an Appointment</span>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-xl bg-playful-aqua p-gutter-xs shadow-md">
                  <BrandImage
                    src={SITE_INFO.heroPhotoUrl}
                    alt="Troy Alwood kneeling beside his mobile grooming van with five happy dogs"
                    className="w-full h-72 sm:h-80 object-cover object-top rounded-lg border-2 border-clean-white"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* First-Person Story */}
          <section className="py-section px-page-margin bg-light-surface">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
              <div className="md:col-span-7 flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  How I got started
                </h2>
                <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
                  I got my start working hands-on with dogs at Applewood Kennels, where I learned that patience and clear communication matter just as much as a good pair of clippers.
                </p>
                <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                  Before settling in Arizona, I groomed and worked with dogs across Houston, Seattle, Paradise Valley, and Phoenix. Every stop taught me how different breeds, coat types, and personalities respond when you slow down and take the stress out of the room.
                </p>
                <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                  Today, I bring that same one-on-one focus straight to families in Scottsdale and the Phoenix metro area—right outside your front door.
                </p>
              </div>

              {/* Journey Highlights Card */}
              <aside className="md:col-span-5 bg-light-surface-container-low rounded-xl border-2 border-sunshine-yellow p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container shrink-0">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-deep-ocean-teal">
                    Where I’ve worked
                  </h3>
                </div>

                <ul className="flex flex-col gap-gutter-sm">
                  <li className="flex items-start gap-gutter-sm bg-clean-white rounded-md p-gutter-sm border border-light-outline-variant">
                    <PawPrint
                      className="w-5 h-5 text-deep-ocean-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-deep-ocean-teal">
                        Applewood Kennels
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Where I built my foundation in dog care and handling.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm bg-clean-white rounded-md p-gutter-sm border border-light-outline-variant">
                    <Building2
                      className="w-5 h-5 text-deep-ocean-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-deep-ocean-teal">
                        Houston &amp; Seattle
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Grooming and training across diverse climates and coat types.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-gutter-sm bg-clean-white rounded-md p-gutter-sm border border-light-outline-variant">
                    <Sun
                      className="w-5 h-5 text-deep-ocean-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-deep-ocean-teal">
                        Paradise Valley &amp; Phoenix
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Now serving local families curbside across Scottsdale and Phoenix.
                      </p>
                    </div>
                  </li>
                </ul>
              </aside>
            </div>
          </section>

          {/* Individual Approach to Each Dog */}
          <section className="py-section px-page-margin bg-light-surface-container-low border-y border-light-outline-variant">
            <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                  My approach with every dog
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                  No assembly-line kennels, no rushed tables—just steady, individual attention.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                <article className="bg-clean-white rounded-lg border-2 border-playful-aqua p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-playful-aqua text-light-on-tertiary-container shrink-0">
                    <Home className="w-[22px] h-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-deep-ocean-teal">
                    Cage-Free at Your Curb
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    Your dog stays right outside your home—no noisy waiting rooms, no crate banks, and no stressful car rides across town.
                  </p>
                </article>

                <article className="bg-clean-white rounded-lg border-2 border-sunshine-yellow p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-sunshine-yellow text-light-on-brand-gold-container shrink-0">
                    <Heart className="w-[22px] h-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-deep-ocean-teal">
                    One Dog at a Time
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    I take time to read your dog’s comfort level, adjusting pace for puppies, seniors, and sensitive dogs so they feel safe.
                  </p>
                </article>

                <article className="bg-clean-white rounded-lg border-2 border-bubblegum-coral p-gutter-lg flex flex-col gap-gutter-sm shadow-sm">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-bubblegum-coral text-light-on-secondary-container shrink-0">
                    <Sparkles className="w-[22px] h-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-deep-ocean-teal">
                    Groomer + Trainer Eye
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    Because I both groom and train, I pair calm handling with clear cues—helping dogs build confidence on the table and on leash.
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* Inside the Mobile Setup + CTA */}
          <section className="py-section px-page-margin bg-light-surface">
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm">
                <div className="md:col-span-5">
                  <div className="rounded-lg bg-light-surface-container-low border border-playful-aqua/60 p-gutter-md flex flex-col gap-gutter-sm">
                    <p className="font-title text-title-md text-deep-ocean-teal">
                      Inside the mobile setup
                    </p>
                    <ul className="flex flex-col gap-gutter-xs">
                      {VAN_FEATURES.map((feat) => {
                        const Icon = feat.icon;
                        return (
                          <li
                            key={feat.label}
                            className="flex items-start gap-gutter-sm py-1.5 border-b border-light-outline-variant/50 last:border-b-0"
                          >
                            <Icon
                              className="w-[18px] h-[18px] text-deep-ocean-teal shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-label text-label-sm text-deep-ocean-teal">
                                {feat.label}
                              </p>
                              <p className="font-body text-body-sm text-light-on-surface-variant">
                                {feat.detail}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal text-balance">
                    Want to see if we’re a good fit?
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface text-pretty max-w-prose">
                    Give me a quick call or send a note about your dog. I’ll let you know when I’m in your Scottsdale or Phoenix neighborhood and talk through what your dog needs.
                  </p>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-gutter-sm pt-gutter-xs">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg whitespace-nowrap shadow-sm transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Call Troy · {SITE_INFO.phoneDisplay}</span>
                    </a>
                    <Link
                      href="/services"
                      className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg rounded-full bg-light-surface-container-low text-deep-ocean-teal border border-light-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span>See Services &amp; Pricing</span>
                      <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </PageTransition>

      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
