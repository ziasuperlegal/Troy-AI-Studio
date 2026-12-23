import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileActionBar from '@/components/MobileActionBar';
import PageTransition from '@/components/PageTransition';
import ContactClient from '@/components/ContactClient';

export const metadata: Metadata = {
  title: "Contact — Troy's What Up Dog",
  description:
    'Request a mobile dog grooming or dog training appointment in Scottsdale or Phoenix, AZ.',
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <Suspense
          fallback={
            <main className="flex-1 bg-light-surface py-section px-page-margin">
              <div className="max-w-5xl mx-auto">
                <div className="h-64 rounded-xl bg-light-surface-container-low animate-pulse" />
              </div>
            </main>
          }
        >
          <ContactClient />
        </Suspense>
      </PageTransition>
      <SiteFooter />
      <MobileActionBar mode="contact" />
    </>
  );
}
