import { Metadata } from 'next';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About M2M Ferries | Maharashtra\'s Premier Ferry Service',
  description: 'Learn about M2M Ferries - Maharashtra\'s first Ro-Pax ferry service connecting Mumbai and Alibaug with modern vessels.',
};

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="text-white py-8" style={{background: 'linear-gradient(to right, #003456, #001a2e)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">About M2M Ferries</h1>
          <p className="mt-2" style={{color: '#f1c257'}}>Maharashtra's Premier Ferry Service</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Vision & Mission */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Our Vision & Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold mb-4" style={{color: '#003456'}}>Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To revolutionize maritime transport in Maharashtra by providing a safe, reliable, and comfortable ferry service that connects communities and promotes sustainable coastal tourism.
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold mb-4" style={{color: '#003456'}}>Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To deliver exceptional ferry services with state-of-the-art vessels, world-class hospitality, and a strong commitment to safety, sustainability, and customer satisfaction.
                </p>
              </div>
            </div>
          </div>

          {/* History & Overview */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">About M2M Ferries</h2>
            <div className="bg-gray-50 rounded-lg p-8">
              <p className="text-gray-700 leading-relaxed mb-4">
                M2M Ferries represents a breakthrough in maritime transportation for Maharashtra. As the first Ro-Pax (Roll-on/Roll-off Passenger) ferry service in the state, we have revolutionized the way people and vehicles travel between Mumbai and Alibaug.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our modern fleet is designed to provide maximum comfort and safety to our passengers. Whether you're traveling with your family, friends, or your vehicle, M2M Ferries offers a seamless and enjoyable journey experience.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We are committed to operating year-round, even during monsoons, ensuring that our passengers can rely on us for their transportation needs regardless of the season. Our mission is to make traveling to Alibaug easy, affordable, and memorable.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Why Choose M2M Ferries</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Year-Round Operation',
                  description: 'We operate throughout the year, even during monsoons, ensuring consistent service for our customers.',
                },
                {
                  title: 'Modern Fleet',
                  description: 'Our state-of-the-art vessels are equipped with the latest technology and safety features.',
                },
                {
                  title: 'Vehicle Transportation',
                  description: 'Transport your car, bike, or bus with our spacious vehicle deck that accommodates over 120 vehicles.',
                },
                {
                  title: 'Premium Amenities',
                  description: 'Enjoy our spacious lounge area, cafeteria, pet zone, and comfortable seating throughout your journey.',
                },
                {
                  title: 'Affordable Pricing',
                  description: 'We believe quality ferry service should be accessible to everyone with our competitive rates.',
                },
                {
                  title: 'Excellent Customer Service',
                  description: 'Our dedicated support team is available 24/7 to assist you with bookings and inquiries.',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle className="h-6 w-6 flex-shrink-0 mt-1" style={{color: '#003456'}} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Commitment */}
          <div className="rounded-lg p-8" style={{backgroundColor: '#f1c257', color: '#003456'}}>
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Commitment</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span style={{color: '#003456'}} className="font-bold">✓</span>
                <span>Safety: Maintaining the highest safety standards for all passengers and vehicles</span>
              </li>
              <li className="flex gap-3">
                <span style={{color: '#003456'}} className="font-bold">✓</span>
                <span>Reliability: Ensuring punctual departures and arrivals</span>
              </li>
              <li className="flex gap-3">
                <span style={{color: '#003456'}} className="font-bold">✓</span>
                <span>Comfort: Providing premium amenities and hospitality</span>
              </li>
              <li className="flex gap-3">
                <span style={{color: '#003456'}} className="font-bold">✓</span>
                <span>Sustainability: Operating with environmental responsibility</span>
              </li>
              <li className="flex gap-3">
                <span style={{color: '#003456'}} className="font-bold">✓</span>
                <span>Innovation: Continuously improving our services and technology</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
