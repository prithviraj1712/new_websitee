import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import NewBookingWidget from '@/components/NewBookingWidget';
import ExperienceSection from '@/components/ExperienceSection';
import PricingPreview from '@/components/PricingPreview';

export const metadata: Metadata = {
  title: 'M2M Ferries | Book Your Ferry Tickets Online',
  description: 'Book your M2M Ferry tickets online. Travel between Mumbai and Alibaug with comfort and convenience. Year-round operation.',
};

export default function Home() {
  return (
    <div className="w-full">
      <Navbar />
      <NewBookingWidget />
      <ExperienceSection />
      <PricingPreview />
    </div>
  );
}
