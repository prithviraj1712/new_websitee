import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { TERMINALS, CONTACT_INFO, NAVIGATION_LINKS } from '@/lib/constants';

export default function Footer() {
  const moreLinks = [
    { label: 'About M2M Ferries', href: '/about' },
    { label: 'In The Spotlight', href: '/spotlight' },
    { label: 'Travel Guide', href: '/travel-guide' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Discover Mandwa Port', href: '/discover-mandwa' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div>
            <div className="text-2xl font-bold text-blue-400 mb-4">M2M Ferries</div>
            <p className="text-gray-300 text-sm">
              Maharashtra's premier Ro-Pax ferry service, connecting Mumbai and Alibaug with modern vessels and exceptional service.
            </p>
          </div>

          {/* Mumbai Terminal */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Mumbai Terminal</h3>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm">{TERMINALS.mumbai.name}</p>
              <p className="text-gray-300 text-sm">{TERMINALS.mumbai.address}</p>
              <p className="text-gray-300 text-sm">{TERMINALS.mumbai.city}</p>
              <Link
                href={TERMINALS.mumbai.maps_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm inline-flex items-center gap-2 mt-2"
              >
                <MapPin size={16} />
                Get Direction
              </Link>
            </div>
          </div>

          {/* Mandwa Terminal */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Mandwa Terminal</h3>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm">{TERMINALS.mandwa.name}</p>
              <p className="text-gray-300 text-sm">{TERMINALS.mandwa.address}</p>
              <p className="text-gray-300 text-sm">{TERMINALS.mandwa.city}</p>
              <Link
                href={TERMINALS.mandwa.maps_link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 text-sm inline-flex items-center gap-2 mt-2"
              >
                <MapPin size={16} />
                Get Direction
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">Contact Us</h3>
            <div className="space-y-3">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="text-gray-300 hover:text-blue-400 text-sm inline-flex items-center gap-2"
              >
                <Phone size={16} />
                {CONTACT_INFO.phone}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-gray-300 hover:text-blue-400 text-sm inline-flex items-center gap-2"
              >
                <Mail size={16} />
                {CONTACT_INFO.email}
              </a>
            </div>

            {/* Social Media */}
            <div className="mt-4 flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* More Links Section */}
        <div className="border-t border-gray-700 py-6 mb-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-400">More Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {moreLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-blue-400 text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>© 2026, M2M Ferries. All Right Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
