'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MapPin,
  Phone,
  CheckCircle2,
  Send,
  Truck,
  Mail,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import {
  SERVICES,
  SITE_INFO,
  validateAppointmentInput,
  type AppointmentRequest,
} from '@/lib/site-data';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'wud_recent_requests_v1';

export default function ContactClient() {
  const searchParams = useSearchParams();

  const initialServiceParam = searchParams.get('service');
  const validInitialService =
    initialServiceParam && SERVICES.some((item) => item.slug === initialServiceParam)
      ? initialServiceParam
      : '';

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [zip, setZip] = useState('');
  const [service, setService] = useState(validInitialService);
  const [dog, setDog] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [latestRequest, setLatestRequest] = useState<AppointmentRequest | null>(null);
  const [savedRequests, setSavedRequests] = useState<AppointmentRequest[]>([]);

  // Hydrate saved local requests asynchronously after mount to avoid SSR mismatch and cascading renders
  useEffect(() => {
    let active = true;
    const loadSaved = async () => {
      await Promise.resolve();
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AppointmentRequest[];
          if (Array.isArray(parsed)) {
            setSavedRequests(parsed.slice(0, 5));
          }
        }
      } catch {
        // Ignore storage read errors
      }
    };
    void loadSaved();
    return () => {
      active = false;
    };
  }, []);

  const persistRequest = (record: AppointmentRequest) => {
    setSavedRequests((prev) => {
      const next = [record, ...prev.filter((r) => r.id !== record.id)].slice(0, 5);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const clearSavedRequests = () => {
    setSavedRequests([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validateAppointmentInput({
      name,
      contact,
      zip,
      service,
      dog,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLatestRequest(null);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          zip: zip.trim(),
          service,
          dog: dog.trim(),
          notes: notes.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors as Record<string, string>);
        } else {
          setSubmitError(
            data?.error ?? 'Could not submit your request. Please call Troy directly.'
          );
        }
        return;
      }

      const saved = data.request as AppointmentRequest;
      setLatestRequest(saved);
      persistRequest(saved);

      setName('');
      setContact('');
      setZip('');
      setService('');
      setDog('');
      setNotes('');

      const banner = document.getElementById('request-success');
      if (banner) {
        banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } catch {
      setSubmitError(
        'Connection issue while sending your request. Please try again or call (928) 232-3034.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (fieldName: string) =>
    cn(
      'min-h-[48px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none',
      errors[fieldName] ? 'border-2 border-light-error' : 'border border-light-outline'
    );

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="bg-deep-ocean-teal text-clean-white pt-gutter-lg pb-gutter-xl px-page-margin">
        <div className="max-w-5xl mx-auto flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-sm">
              <MapPin className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.serviceArea}</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-clean-white text-balance">
            Tell me about your dog.
          </h1>

          <p className="font-body text-body-lg text-warm-cream text-pretty max-w-prose">
            Call Troy directly or send an appointment request below. Sending a request starts the conversation—it’s not a confirmed booking until Troy follows up.
          </p>

          <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-playful-aqua text-light-on-tertiary-container font-label text-label-lg whitespace-nowrap shadow-sm transition-colors duration-state-change hover:bg-sunshine-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Call Troy · {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Form + Direct Contact Grid */}
      <section className="py-section px-page-margin bg-light-surface">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {/* Appointment Request Form */}
          <div className="md:col-span-7 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest rounded-xl border-2 border-playful-aqua p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-ocean-teal">
                  Request an Appointment
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Share a few details below and Troy will follow up directly. Need a faster answer? Call{' '}
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-deep-ocean-teal underline font-mono"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>

              {/* Success State Banner */}
              {latestRequest && (
                <div
                  id="request-success"
                  role="status"
                  aria-live="polite"
                  className="bg-light-surface-container-low rounded-lg border-2 border-deep-ocean-teal p-gutter-md flex items-start gap-gutter-sm"
                >
                  <CheckCircle2
                    className="w-6 h-6 text-deep-ocean-teal shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-gutter-xs">
                    <p className="font-title text-title-md text-deep-ocean-teal">
                      Request received. Troy will follow up to confirm availability.
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface">
                      Reference:{' '}
                      <span className="font-mono font-bold tabular-nums text-deep-ocean-teal">
                        {latestRequest.referenceCode}
                      </span>{' '}
                      · {latestRequest.serviceLabel} for {latestRequest.dog} (ZIP{' '}
                      <span className="font-mono tabular-nums">{latestRequest.zip}</span>).
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      A request is not a confirmed booking until Troy follows up. Need a faster answer? Call{' '}
                      <a
                        href={SITE_INFO.phoneHref}
                        className="text-deep-ocean-teal underline font-mono"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              {/* Server / Connection Error Banner */}
              {submitError && (
                <div
                  role="alert"
                  className="bg-light-error-container rounded-lg border border-light-error p-gutter-md flex items-start gap-gutter-sm text-light-on-error-container"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="font-body text-body-sm">{submitError}</p>
                </div>
              )}

              <form
                id="appointment-request-form"
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-md scroll-mt-24"
              >
                {/* Name */}
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Your name
                  </span>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    placeholder="e.g. Jordan Miller"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <span
                      id="error-name"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      {errors.name}
                    </span>
                  )}
                </label>

                {/* Phone or Email */}
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Phone or email
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      className="w-5 h-5 text-light-on-surface-variant absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="field-contact"
                      name="contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((prev) => ({ ...prev, contact: '' }));
                      }}
                      placeholder="(928) 232-3034 or you@example.com"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={
                        errors.contact ? 'hint-contact error-contact' : 'hint-contact'
                      }
                      className={cn(inputClass('contact'), 'w-full pl-10')}
                    />
                  </div>
                  <span
                    id="hint-contact"
                    className="font-body text-body-sm text-light-on-surface-variant"
                  >
                    How should Troy reach you to confirm availability?
                  </span>
                  {errors.contact && (
                    <span
                      id="error-contact"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      {errors.contact}
                    </span>
                  )}
                </label>

                {/* ZIP Code & Service Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      ZIP code
                    </span>
                    <input
                      id="field-zip"
                      name="zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      required
                      value={zip}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 5);
                        setZip(digits);
                        if (errors.zip) setErrors((prev) => ({ ...prev, zip: '' }));
                      }}
                      placeholder="e.g. 85251"
                      aria-invalid={Boolean(errors.zip)}
                      aria-describedby={errors.zip ? 'error-zip' : undefined}
                      className={cn(inputClass('zip'), 'font-mono tabular-nums')}
                    />
                    {errors.zip && (
                      <span
                        id="error-zip"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
                        {errors.zip}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-gutter-xs w-full">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Service needed
                    </span>
                    <select
                      id="field-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service)
                          setErrors((prev) => ({ ...prev, service: '' }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={inputClass('service')}
                    >
                      <option value="">Choose a service…</option>
                      {SERVICES.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.selectLabel}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span
                        id="error-service"
                        role="alert"
                        className="font-body text-body-sm text-light-error"
                      >
                        {errors.service}
                      </span>
                    )}
                  </label>
                </div>

                {/* Dog's Name & Breed/Size */}
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Dog’s name &amp; breed/size
                  </span>
                  <input
                    id="field-dog"
                    name="dog"
                    type="text"
                    required
                    value={dog}
                    onChange={(e) => {
                      setDog(e.target.value);
                      if (errors.dog) setErrors((prev) => ({ ...prev, dog: '' }));
                    }}
                    placeholder="e.g. Cooper, 45 lb Australian Shepherd"
                    aria-invalid={Boolean(errors.dog)}
                    aria-describedby={errors.dog ? 'error-dog' : undefined}
                    className={inputClass('dog')}
                  />
                  {errors.dog && (
                    <span
                      id="error-dog"
                      role="alert"
                      className="font-body text-body-sm text-light-error"
                    >
                      {errors.dog}
                    </span>
                  )}
                </label>

                {/* Optional Notes */}
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Optional notes
                  </span>
                  <textarea
                    id="field-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Coat condition, nervous habits, preferred days, or training goals…"
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>

                <div className="pt-gutter-xs flex flex-col gap-gutter-xs">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-deep-ocean-teal text-clean-white font-label text-label-lg shadow-sm transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {submitting ? 'Sending Request…' : 'Send Appointment Request'}
                    </span>
                  </button>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                    A request is not a confirmed booking until Troy confirms availability.
                  </p>
                </div>
              </form>
            </div>

            {/* Saved Recent Requests (localStorage persistence) */}
            {savedRequests.length > 0 && (
              <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-deep-ocean-teal">
                    Your recent requests
                  </h3>
                  <button
                    type="button"
                    onClick={clearSavedRequests}
                    className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Clear list</span>
                  </button>
                </div>
                <ul className="flex flex-col gap-gutter-xs">
                  {savedRequests.map((reqItem) => (
                    <li
                      key={reqItem.id}
                      className="bg-clean-white rounded-md border border-light-outline-variant p-gutter-sm flex flex-col gap-0.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-deep-ocean-teal">
                          {reqItem.serviceLabel}
                        </span>
                        <span className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                          {reqItem.referenceCode}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface">
                        {reqItem.dog} · ZIP{' '}
                        <span className="font-mono tabular-nums">{reqItem.zip}</span>
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Sent by {reqItem.name} · Pending follow-up
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Direct Contact & Service Area Card */}
          <aside className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-deep-ocean-teal text-clean-white rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <h2 className="font-headline text-headline-md text-clean-white">
                Direct contact
              </h2>
              <p className="font-body text-body-md text-warm-cream text-pretty">
                Prefer to talk it through? Call or text Troy directly to check route availability and pricing.
              </p>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-sunshine-yellow text-light-on-brand-gold-container font-label text-label-lg whitespace-nowrap shadow-sm transition-colors duration-state-change hover:bg-warm-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clean-white"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Call {SITE_INFO.phoneDisplay}</span>
              </a>

              {/* Published Email */}
              <div className="bg-light-primary-container rounded-lg border border-playful-aqua/40 p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-warm-cream">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Email Troy</span>
                  </span>
                </div>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="font-mono text-mono-md text-clean-white underline break-all hover:text-warm-cream"
                >
                  {SITE_INFO.email}
                </a>
                <p className="font-body text-body-sm text-warm-cream">
                  Please call {SITE_INFO.phoneDisplay} for the fastest reply about same-week openings.
                </p>
              </div>
            </div>

            <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-playful-aqua text-light-on-tertiary-container shrink-0">
                  <Truck className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-lg text-deep-ocean-teal">
                  Service Area
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface text-pretty">
                Serving <strong>Scottsdale</strong> and the{' '}
                <strong>Phoenix, Arizona</strong> metro area. Because Troy comes to your driveway, there is no storefront drop-off location.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
