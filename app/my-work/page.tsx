import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MobileActionBar from '@/components/MobileActionBar';
import PageTransition from '@/components/PageTransition';
import MyWorkClient from '@/components/MyWorkClient';

export const metadata: Metadata = {
  title: "My Work — Troy's What Up Dog",
  description:
    'Browse recent mobile dog grooming cuts and training sessions in Scottsdale and Phoenix, AZ.',
};

export default function MyWorkPage() {
  return (
    <>
      <SiteHeader />
      <PageTransition>
        <MyWorkClient />
      </PageTransition>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
