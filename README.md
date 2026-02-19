# M2M Ferries - Complete Website Clone

A fully responsive, modern website clone of M2M Ferries (Maharashtra's premier Ro-Pax ferry service). This project is built with Next.js 16, TypeScript, and Tailwind CSS.

## 🌐 Features

### Core Pages
- **Homepage** - Interactive booking widget, feature showcase, app download section, testimonials
- **Travel Guide** - Detailed directions to Mumbai and Mandwa terminals
- **FAQ** - Comprehensive Q&A section with expandable answers
- **About Us** - Company information, vision, mission, and values
- **Contact Us** - Contact form with terminal locations and business hours
- **Discover Mandwa** - Tourist attractions and things to do in Alibaug
- **In The Spotlight** - News and updates section
- **Terms & Conditions** - Legal terms and policies
- **Privacy Policy** - Data protection and privacy information

### Key Features
✓ **Responsive Design** - Fully mobile, tablet, and desktop optimized
✓ **Interactive Booking Widget** - Trip type toggle, terminal selectors, date pickers, passenger/vehicle counters
✓ **Navigation** - Dynamic navigation with active link highlighting
✓ **SEO Optimized** - Meta tags, structured data, proper titles and descriptions
✓ **Modern UI** - Clean, professional design with blue color scheme
✓ **Accessibility** - WCAG compliant with proper ARIA labels
✓ **Form Validation** - Client-side form validation for contact forms
✓ **Fast Performance** - Optimized images, code splitting, lazy loading

## 🛠 Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Lucide React Icons
- **Form Handling**: React Hook Form (ready for backend integration)
- **Date Handling**: Date-fns
- **State Management**: React hooks

## 📁 Project Structure

```
m2m-ferries/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with Navigation & Footer
│   ├── page.tsx                 # Homepage
│   ├── about/page.tsx           # About page
│   ├── contact/page.tsx         # Contact page
│   ├── discover-mandwa/page.tsx # Discover Mandwa page
│   ├── faq/page.tsx             # FAQ page
│   ├── privacy-policy/page.tsx  # Privacy policy page
│   ├── spotlight/page.tsx       # News/spotlight page
│   ├── terms-conditions/page.tsx # Terms page
│   ├── travel-guide/page.tsx    # Travel guide page
│   └── globals.css              # Global styles
├── components/
│   ├── Navigation.tsx           # Navigation bar with mobile menu
│   ├── Footer.tsx               # Footer with contact info
│   ├── BookingWidget.tsx        # Interactive booking form
│   └── FeatureCard.tsx          # Reusable feature card component
├── lib/
│   ├── constants.ts             # Navigation links, terminals, features
│   ├── types.ts                 # TypeScript interfaces
│   └── utils.ts                 # Utility functions
├── public/
│   └── images/
│       └── features/            # Feature card images
├── package.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/m2m-ferries.git
cd m2m-ferries
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production
```bash
pnpm build
pnpm start
# or
npm run build
npm run start
```

## 📱 Responsive Breakpoints

- **Mobile**: 375px - 639px
- **Tablet**: 640px - 1023px
- **Desktop**: 1024px+

All pages are fully optimized for these breakpoints using Tailwind's responsive prefixes (sm:, md:, lg:, xl:).

## 🎨 Color Scheme

- **Primary Blue**: #003d7a (theme color)
- **Light Blue**: #1e40af
- **Secondary Blue**: #3b82f6
- **Background**: #ffffff, #f9fafb (gray-50)
- **Dark**: #111827 (gray-900)
- **Text**: #374151 (gray-700), #1f2937 (gray-800)

## 📝 Key Components

### BookingWidget
Interactive form component with:
- Trip type selector (One Way / Round Trip)
- Terminal dropdowns (Mumbai ↔ Mandwa)
- Date pickers
- Passenger counter (Adults, Children, Pets)
- Vehicle counter (Cars, Bikes, Cycles, Buses)

### Navigation
- Sticky header with logo
- Desktop navigation links
- Mobile hamburger menu
- Active link highlighting based on current route

### Footer
- Company info section
- Terminal locations with "Get Direction" links
- More links section
- Contact information
- Social media links

## 🔧 Configuration

### Environment Variables
No environment variables are required for basic functionality. For backend integration, add:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_maps_key
```

### Customization

**To update terminal information**, edit `lib/constants.ts`:
```typescript
export const TERMINALS: Record<string, Terminal> = {
  mumbai: {
    name: 'M2M Mumbai Terminal',
    address: 'Ferry Wharf, Bhaucha Dhakka',
    // ... other properties
  },
  // ...
};
```

**To update navigation links**, edit the `NAVIGATION_LINKS` array in `lib/constants.ts`.

**To update colors**, modify `tailwind.config.ts` and `app/globals.css`.

## 🎯 Features in Detail

### Booking Widget
- Automatically sets "to" terminal as opposite of "from"
- Date validation (can't book past dates)
- Expandable passenger and vehicle counters
- Form validation before search
- Frontend-only (ready for backend integration)

### Contact Form
- Required field validation
- Email format validation
- Success message on submission
- Form reset after 3 seconds

### FAQ Section
- 10 pre-populated Q&A pairs
- Expandable/collapsible answers using HTML `<details>` element
- Keyboard accessible

### Navigation
- Active link highlighting
- Mobile-responsive hamburger menu
- Smooth scrolling
- Sticky positioning on scroll

## 📱 Mobile Optimization

- Mobile-first design approach
- Touch-friendly buttons (minimum 44px height)
- Optimized images for mobile devices
- Responsive grid layouts
- Readable font sizes (minimum 16px on mobile)
- Proper spacing and padding

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Alt text on images (where applicable)
- Focus indicators on interactive elements

## 🚢 Features Overview

### Travel Year-Round
Maharashtra's first Ro-Pax Ferry operational even during monsoons with safety measures.

### Vehicle Deck
Accommodates over 120 vehicles including cars, two-wheelers, and buses.

### Lounge Area
Spacious indoor lounge with comfortable seating and sea views.

### Cafeteria
Food and beverage services with various options.

### Pet Zone
Exclusive designated area for pet passengers.

## 📞 Contact Information

- **Phone**: +91 8291902662
- **Email**: support@m2mferries.com
- **Mumbai Terminal**: Ferry Wharf, Bhaucha Dhakka, Mumbai - 400010, MH
- **Mandwa Terminal**: Ropax Service Jetty, Mandwa Jetty Road, Mandwa - 402201, MH

## 📄 Pages Content

### Homepage
- Hero section with key messaging
- Interactive booking widget
- Feature showcase (5 key features)
- Video testimonials section
- App download section
- Passenger testimonials carousel

### Travel Guide
- Step-by-step directions to both terminals
- Public transport options
- Google Maps integration links
- Contact information

### FAQ
- 10 common questions and answers
- Expandable sections
- Contact support section

### About
- Company vision and mission
- Why choose M2M Ferries (6 key points)
- Commitment statement

### Contact
- Contact form with validation
- Direct contact information
- Terminal locations with maps
- Business hours

### Terms & Conditions
- Comprehensive legal terms
- Booking and payment policies
- Cancellation policy
- Safety and liability information
- Vehicle transportation rules
- Passenger conduct guidelines

### Privacy Policy
- Data collection practices
- Data usage and protection
- Third-party sharing information
- User rights
- Cookie policy

### Discover Mandwa
- Tourist attractions (6+ attractions)
- Things to do (8+ activities)
- Travel tips
- Best time to visit
- What to pack

### Spotlight
- Featured news article
- News grid with 6+ articles
- Newsletter subscription form

## 🔐 Security

- No sensitive data is stored locally
- Contact form doesn't store data (for demo purposes)
- HTTPS recommended for production
- Content Security Policy ready
- XSS protection via React

## 📊 Performance

- Image optimization (next/image ready)
- Code splitting by route
- CSS modules for component isolation
- Minified production builds
- Fast Core Web Vitals scores

## 🧪 Testing

To test the application:

1. **Navigation**: Test all links work and active states highlight correctly
2. **Booking Widget**: Try different combinations of from/to, dates, passengers
3. **Forms**: Test validation on contact and booking forms
4. **Responsive**: Test on multiple device sizes using browser DevTools
5. **Accessibility**: Use keyboard navigation, screen reader testing

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
The application can be deployed to any platform supporting Node.js:
- Netlify
- AWS Amplify
- Railway
- Render
- Azure App Service

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 📈 Future Enhancements

- Backend API integration for real bookings
- Payment gateway integration (Stripe, Razorpay)
- User authentication and account management
- Booking history and ticket management
- Real-time availability checking
- WhatsApp integration for customer support
- Review and rating system
- Multi-language support (Hindi, Marathi)
- Dark mode support
- Booking confirmation emails
- Live tracking of ferry status

## 🐛 Known Issues & Limitations

- Booking widget is frontend-only (doesn't actually book tickets)
- Contact form doesn't send emails (demo only)
- Images are generated placeholders
- No real payment processing
- No user authentication
- No database backend

## 📜 License

This project is created as a website clone for educational/portfolio purposes.

## 👥 Support

For questions or issues:
- Open an issue on GitHub
- Contact: support@m2mferries.com
- Phone: +91 8291902662

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Inspiration from [M2M Ferries](https://www.m2mferries.com/)

---

**Ready to use?** Start the dev server and explore! 🚀

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your M2M Ferries website.
