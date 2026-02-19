import { Metadata } from 'next';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'In The Spotlight | M2M Ferries News & Updates',
  description: 'Latest news, updates, and featured stories about M2M Ferries and the ferry industry.',
};

export default function SpotlightPage() {
  const articles = [
    {
      id: 1,
      title: 'M2M Ferries Celebrates First Year of Successful Operations',
      excerpt: 'A milestone celebration as M2M Ferries marks a year of providing reliable, comfortable ferry services and becoming Maharashtra\'s go-to ferry operator.',
      author: 'M2M Team',
      date: 'January 15, 2026',
      category: 'Milestone',
      image: '🎉',
    },
    {
      id: 2,
      title: 'New Features Added to M2M Ferries Mobile App',
      excerpt: 'Enhanced user experience with new booking features, real-time notifications, and exclusive app-only discounts for our valued passengers.',
      author: 'Technology Team',
      date: 'January 10, 2026',
      category: 'Technology',
      image: '📱',
    },
    {
      id: 3,
      title: 'Monsoon Operations: M2M Ferries Continues to Lead',
      excerpt: 'While other operators suspend services, M2M Ferries continues to operate safely throughout the monsoon season with specialized procedures.',
      author: 'Operations Team',
      date: 'January 5, 2026',
      category: 'Operations',
      image: '⛈️',
    },
    {
      id: 4,
      title: 'Sustainable Ferry Operations: Our Commitment',
      excerpt: 'M2M Ferries announces new environmental initiatives aimed at reducing carbon footprint and promoting eco-friendly maritime transport.',
      author: 'Sustainability Lead',
      date: 'December 28, 2025',
      category: 'Sustainability',
      image: '🌍',
    },
    {
      id: 5,
      title: 'Customer Testimonials: What Our Passengers Say',
      excerpt: 'Hear from satisfied customers about their experiences with M2M Ferries and why we\'re their preferred choice for coastal travel.',
      author: 'Customer Relations',
      date: 'December 20, 2025',
      category: 'Customer Stories',
      image: '⭐',
    },
    {
      id: 6,
      title: 'Record-Breaking Passenger Numbers This Holiday Season',
      excerpt: 'M2M Ferries experiences unprecedented demand as more travelers discover the ease and comfort of ferry travel to Alibaug.',
      author: 'Marketing Team',
      date: 'December 15, 2025',
      category: 'News',
      image: '📈',
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">In The Spotlight</h1>
          <p className="text-blue-100 mt-2">Latest news and updates from M2M Ferries</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Article */}
          {articles.length > 0 && (
            <div className="mb-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 items-center">
                <div className="text-6xl text-center">{articles[0].image}</div>
                <div className="md:col-span-2">
                  <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    {articles[0].category}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{articles[0].title}</h2>
                  <p className="text-gray-700 leading-relaxed mb-6">{articles[0].excerpt}</p>
                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      {articles[0].author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      {articles[0].date}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Articles Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-8 text-gray-900">More Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.slice(1).map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col"
                >
                  <div className="h-40 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-5xl">
                    {article.image}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold mb-3 w-fit">
                      {article.category}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                      {article.excerpt}
                    </p>
                    <div className="flex flex-col gap-2 text-xs text-gray-500 border-t border-gray-200 pt-4">
                      <div className="flex items-center gap-2">
                        <User size={14} />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        {article.date}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-12 bg-blue-600 text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
            <p className="mb-6">Subscribe to our newsletter to get the latest news and updates about M2M Ferries.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
