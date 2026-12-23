import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileActionBar from '@/components/MobileActionBar';
import PageTransition from '@/components/PageTransition';
import ServicesClient from '@/components/ServicesClient';

export const metadata: Metadata = {
  title: "Services & Pricing — Troy's What Up Dog",
  description:
    'Mobile dog grooming and dog training services in Scottsdale and Phoenix, AZ. Request a custom quote today.',
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <ServicesClient />
      </PageTransition>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
