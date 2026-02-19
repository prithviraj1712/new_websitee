import { Terminal, Feature } from './types';

export const NAVIGATION_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About M2M Ferries' },
  { href: '/travel-guide', label: 'Travel Guide' },
  { href: '/faq', label: 'FAQ' },
  { href: '/spotlight', label: 'In The Spotlight' },
  { href: '/discover-mandwa', label: 'Discover Mandwa Port' },
  { href: '/terms-conditions', label: 'Terms & Conditions' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/contact', label: 'Contact' },
];

export const TERMINALS: Record<string, Terminal> = {
  mumbai: {
    name: 'M2M Mumbai Terminal',
    address: 'Ferry Wharf, Bhaucha Dhakka',
    city: 'Mumbai - 400010, MH',
    phone: '+91 8291902662',
    directions: 'Princess Docks Terminal',
    maps_link: 'https://goo.gl/maps/KLUkGuaNSJSX7RbW7',
  },
  mandwa: {
    name: 'M2M Mandwa Terminal',
    address: 'Ropax Service Jetty, Mandwa Jetty Road',
    city: 'Mandwa - 402201, MH',
    phone: '+91 8291902662',
    directions: 'Mandwa Ropax Terminal',
    maps_link: 'https://goo.gl/maps/KLUkGuaNSJSX7RbW7',
  },
};

export const FEATURES: Feature[] = [
  {
    icon: 'calendar',
    title: 'Travel Year-round',
    description:
      "Maharashtra's 1st Ro-Pax Ferry that's operational year-round, even during monsoons.",
    image: '/images/features/travel-year-round.jpg',
  },
  {
    icon: 'car',
    title: 'Vehicle Deck',
    description: 'Our vehicle deck can accommodate over 120 cars, two-wheelers, and even buses.',
    image: '/images/features/vehicle-deck.jpg',
  },
  {
    icon: 'sofa',
    title: 'Lounge Area',
    description: 'Our spacious indoor lounge area is equipped with all the amenities for a comfortable sail.',
    image: '/images/features/lounge-area.jpg',
  },
  {
    icon: 'utensils',
    title: 'Cafeteria',
    description: 'Our cafeteria is ready with your favourite bites & refreshments to add more flavour to your sails.',
    image: '/images/features/cafeteria.jpg',
  },
  {
    icon: 'paw',
    title: 'Pet Area',
    description: 'Our exclusive pet zone invites your four-legged best friends to join you on your adventures!',
    image: '/images/features/pet-area.jpg',
  },
];

export const CONTACT_INFO = {
  phone: '+91 8291902662',
  email: 'support@m2mferries.com',
  phone_icon: '📱',
  email_icon: '✉️',
};

export const SOCIAL_MEDIA = [
  { platform: 'facebook', url: 'https://facebook.com', icon: '👍' },
  { platform: 'twitter', url: 'https://twitter.com', icon: '𝕏' },
  { platform: 'instagram', url: 'https://instagram.com', icon: '📷' },
  { platform: 'linkedin', url: 'https://linkedin.com', icon: '💼' },
];
