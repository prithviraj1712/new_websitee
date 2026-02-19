import { Metadata } from 'next';
import { MapPin, Bus, Car, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Travel Guide | M2M Ferries - How to Reach Mandwa & Mumbai Terminal',
  description: 'Complete travel guide to reach M2M Ferries terminals in Mumbai and Mandwa. Directions, public transport options, and contact information.',
};

export default function TravelGuidePage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Travel Guide</h1>
          <p className="text-blue-100 mt-2">How to reach our terminals</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex gap-4 mb-8 border-b border-gray-200">
            <a href="#mandwa" className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-semibold">
              Mandwa Terminal
            </a>
            <a href="#mumbai" className="px-4 py-2 text-gray-600 hover:text-blue-600">
              Ferry Wharf Terminal
            </a>
          </div>

          {/* Mandwa Terminal Section */}
          <div id="mandwa" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">How To Reach Mandwa Terminal</h2>
            
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <div className="flex gap-4 mb-4">
                <MapPin className="text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">M2M Mandwa Terminal</h3>
                  <p className="text-gray-600">Ropax Service Jetty, Mandwa Jetty Road, Mandwa - 402201, MH</p>
                </div>
              </div>
              <a
                href="https://goo.gl/maps/KLUkGuaNSJSX7RbW7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
              >
                <MapPin size={18} />
                View on Google Maps
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* By Car */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
                  <Car className="text-blue-600" />
                  By Car
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p className="font-semibold">FROM ALIBAUG:</p>
                  <ol className="list-decimal list-inside space-y-2 text-sm">
                    <li>Head north on Alibaug Rewas Road toward Savta Mali Road</li>
                    <li>At Dr. Vhorkate Shatayu Aashram Hospital, continue onto Alibag - Rewas Road</li>
                    <li>Continue straight onto Mandwa Jetty Road</li>
                    <li>Slight left to stay on Mandwa Jetty Road</li>
                    <li>At the end of Mandwa Jetty Road, take a left to enter the Mandwa Ropax Terminal</li>
                  </ol>
                </div>
              </div>

              {/* By Public Transport */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
                  <Bus className="text-blue-600" />
                  By Public Transport
                </h3>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <p className="font-semibold">Bus:</p>
                    <p className="text-sm">Take the hourly MSRTC Bus (Alibaug-Rewas via Chondhi route) from Alibaug to Mandwa Phata bus stop and take private auto rickshaw to Mandwa Jetty (Limited Availability)</p>
                  </div>
                  <div>
                    <p className="font-semibold">Auto Rickshaw:</p>
                    <p className="text-sm">Direct hire Auto rickshaw from Alibaug city to Mandwa Jetty</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr className="my-12" />

          {/* Mumbai Terminal Section */}
          <div id="mumbai">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">How To Reach Ferry Wharf Terminal</h2>
            
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <div className="flex gap-4 mb-4">
                <MapPin className="text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">M2M Mumbai Terminal</h3>
                  <p className="text-gray-600">Ferry Wharf, Bhaucha Dhakka, Mumbai - 400010, MH</p>
                </div>
              </div>
              <a
                href="https://goo.gl/maps/KLUkGuaNSJSX7RbW7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
              >
                <MapPin size={18} />
                View on Google Maps
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* From North Mumbai */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">From North Mumbai</h3>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <p className="font-semibold">Via P D'Mello Road:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm mt-2">
                      <li>Turn left at the traffic lights on P D'Mello Road towards Princess Docks</li>
                      <li>Continue going straight under the eastern freeway</li>
                      <li>At the end of the road, take a right turn and continue straight towards Bhaucha Dhakka</li>
                      <li>At the next traffic lights, proceed straight through the white gates next to the Police Chowky</li>
                      <li>At the end of the road, take a left towards the Ropax Ferry Terminal</li>
                    </ol>
                  </div>
                  <div className="mt-4">
                    <p className="font-semibold">Via Eastern Freeway:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm mt-2">
                      <li>Take the exit for Yellow Gate</li>
                      <li>At the end of the road, take a right turn and continue straight towards Bhaucha Dhakka</li>
                      <li>At the next traffic light, take a right turn through the white gates next to the police Chowky</li>
                      <li>At the end of the road, take a left towards the Ropax Ferry Terminal</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* From South Mumbai */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">From South Mumbai</h3>
                <div className="space-y-4 text-gray-700">
                  <p className="text-sm">Take P D'Mello Road towards Princess Docks and avoid taking the eastern freeway. Continue straight through the traffic lights. At the next traffic light, take a right turn through the white gates next to the police Chowky. At the end of the road, take a left towards the Ropax Ferry Terminal.</p>
                  
                  <p className="text-sm font-semibold mt-4">Alternatively:</p>
                  <p className="text-sm">You can use navigation apps like Google Maps for real-time directions from your location to Princess Docks / Ferry Wharf Terminal.</p>
                </div>
              </div>
            </div>

            {/* Public Transport */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
                <Bus className="text-blue-600" />
                By Public Transport
              </h3>
              <div className="space-y-4 text-gray-700 text-sm">
                <p>The Mumbai Terminal is well-connected by public transportation including buses, local trains, and taxis. We recommend using Google Maps for the most updated and convenient public transport routes to reach the terminal.</p>
                <p className="font-semibold">For any queries, please contact us:</p>
                <a href="tel:+918291902662" className="text-blue-600 hover:text-blue-800 flex items-center gap-2">
                  <Phone size={16} />
                  +91 8291902662
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
