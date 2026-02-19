import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact M2M Ferries | Get in Touch',
  description: 'Contact M2M Ferries for bookings, inquiries, or feedback. Multiple ways to reach our team.',
};

export default function ContactPage() {
  return <ContactClient />;
}
