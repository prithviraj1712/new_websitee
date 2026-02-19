import { Metadata } from 'next';
import { MapPin, Camera, Utensils, DollarSign } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Discover Mandwa Port | M2M Ferries',
  description: 'Explore the beautiful destination of Mandwa and discover top attractions, activities, and things to do.',
};

export default function DiscoverMandwaPage() {
  const attractions = [
    {
      icon: Camera,
      title: 'Alibaug Beach',
      description: 'A pristine sandy beach offering scenic views, water sports, and a perfect spot for relaxation and photography.',
    },
    {
      icon: MapPin,
      title: 'Kolaba Fort',
      description: 'An iconic 17th-century fort offering historical insights and panoramic views of the Arabian Sea and surrounding landscape.',
    },
    {
      icon: Utensils,
      title: 'Local Cuisine',
      description: 'Experience authentic Malvani cuisine with fresh seafood and local delicacies at beachside restaurants and shacks.',
    },
    {
      icon: Camera,
      title: 'Elephant Caves',
      description: 'Ancient caves with carved elephants, located near Alibaug, offering a glimpse into historical rock carving artistry.',
    },
    {
      icon: DollarSign,
      title: 'Water Sports',
      description: 'Enjoy thrilling water activities including banana boat rides, jet skiing, parasailing, and surfing.',
    },
    {
      icon: MapPin,
      title: 'Local Markets',
      description: 'Browse traditional markets and shops selling handicrafts, souvenirs, and authentic local products.',
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Discover Mandwa & Alibaug</h1>
          <p className="text-blue-100 mt-2">Your gateway to coastal adventure</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Welcome to Alibaug</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Alibaug, also known as Alibag, is a picturesque coastal town in Maharashtra, located just across the Arabian Sea from Mumbai. This charming destination has emerged as a popular weekend getaway and holiday destination for nature lovers, history enthusiasts, and adventure seekers.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  With its pristine beaches, historical forts, water sports opportunities, and delicious local cuisine, Alibaug offers something for everyone. The easy accessibility via M2M Ferries makes it an ideal destination for a quick escape from the hustle and bustle of city life.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Whether you're looking for adventure, relaxation, or cultural exploration, Alibaug promises an unforgettable experience.
                </p>
              </div>
              <div className="bg-blue-100 rounded-lg p-8 flex items-center justify-center">
                <div className="text-6xl">🏖️</div>
              </div>
            </div>
          </div>

          {/* Attractions */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Top Attractions & Activities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attractions.map((attraction, index) => {
                const IconComponent = attraction.icon;
                return (
                  <div key={index} className="bg-blue-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <IconComponent className="h-8 w-8 text-blue-600 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{attraction.title}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{attraction.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* What to Do */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Things to Do in Alibaug</h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Beach Time',
                  description: 'Relax on Alibaug Beach, swim in the Arabian Sea, or build sandcastles with family.',
                },
                {
                  title: 'Fort Exploration',
                  description: 'Visit historic forts like Kolaba Fort and Phad Fort to learn about the region\'s rich history.',
                },
                {
                  title: 'Water Sports',
                  description: 'Try exciting activities like parasailing, jet skiing, banana boat rides, and kayaking.',
                },
                {
                  title: 'Local Cuisine',
                  description: 'Savor fresh seafood and authentic Malvani cuisine at local restaurants and beach shacks.',
                },
                {
                  title: 'Village Walk',
                  description: 'Explore local villages, interact with residents, and experience authentic coastal village life.',
                },
                {
                  title: 'Photography',
                  description: 'Capture breathtaking sunrise and sunset views, and the beauty of the coastal landscape.',
                },
                {
                  title: 'Camping & Picnic',
                  description: 'Organize beach picnics, bonfires, or camping experiences with family and friends.',
                },
                {
                  title: 'Shopping',
                  description: 'Browse local markets for handicrafts, souvenirs, and authentic products made by local artisans.',
                },
              ].map((activity, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{activity.title}</h3>
                  <p className="text-gray-700">{activity.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Travel Tips */}
          <div className="bg-blue-50 rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Travel Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Best Time to Visit</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li><strong>October to February:</strong> Perfect weather, cool temperatures, and clear skies</li>
                  <li><strong>March to May:</strong> Hot season, ideal for water sports</li>
                  <li><strong>June to September:</strong> Monsoon season, fewer crowds, lush green landscape</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What to Pack</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>Sunscreen and sunglasses</li>
                  <li>Light, breathable clothing</li>
                  <li>Swimwear and beach towel</li>
                  <li>Comfortable walking shoes</li>
                  <li>Medications and first aid kit</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Ready to explore Alibaug?</h2>
            <p className="text-gray-600 mb-8">Book your ferry tickets with M2M Ferries and start your coastal adventure today!</p>
            <a
              href="/"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold inline-block"
            >
              Book Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
