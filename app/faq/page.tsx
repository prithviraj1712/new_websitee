import { Metadata } from 'next';
import { ChevronDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'FAQ | M2M Ferries - Frequently Asked Questions',
  description: 'Find answers to common questions about M2M Ferries bookings, services, and operations.',
};

export default function FAQPage() {
  const faqs = [
    {
      question: 'How do I book a ferry ticket?',
      answer: 'You can book your ferry ticket through our website by filling in your travel details (from, to, date, passengers, and vehicles) and clicking the search button. You can also download our mobile app for convenient on-the-go bookings.',
    },
    {
      question: 'What is the ferry journey duration?',
      answer: 'The journey duration between Mumbai and Alibaug typically takes around 1 hour depending on weather conditions and sea state.',
    },
    {
      question: 'Can I bring my vehicle on the ferry?',
      answer: 'Yes! Our vehicle deck can accommodate over 120 cars, two-wheelers, and even buses. You can book space for your vehicle along with your passenger ticket.',
    },
    {
      question: 'Are pets allowed on the ferry?',
      answer: 'Yes, we have an exclusive pet zone on our ferry. Your four-legged best friends are welcome! Just mention the number of pets while booking.',
    },
    {
      question: 'What facilities are available on the ferry?',
      answer: 'Our ferries are equipped with a spacious lounge area with all amenities, a cafeteria with food and beverages, pet zone, and comfortable seating areas for a pleasant journey.',
    },
    {
      question: 'Is the ferry operational during monsoons?',
      answer: 'Yes! M2M Ferries is Maharashtra\'s first Ro-Pax Ferry that\'s operational year-round, even during monsoons. However, operations may be suspended during extreme weather conditions for safety reasons.',
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy allows cancellations up to a certain time before departure. Please check our terms and conditions or contact us for specific details.',
    },
    {
      question: 'How can I contact customer support?',
      answer: 'You can reach our customer support team at +91 8291902662 or email us at support@m2mferries.com. We\'re available to assist you with any queries.',
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes, we offer special rates for group bookings. Please contact our team at support@m2mferries.com for group booking inquiries.',
    },
    {
      question: 'What documents do I need to carry?',
      answer: 'You should carry a valid photo ID (Aadhar, Passport, Driving License, etc.) for identity verification at the terminal.',
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="text-blue-100 mt-2">Find answers to common queries</p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <details key={index} className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <summary className="flex cursor-pointer items-center justify-between p-6 text-lg font-semibold text-gray-900 hover:bg-blue-50">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 text-gray-600 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Didn't find your answer?</h3>
            <p className="text-gray-600 mb-6">Our support team is here to help. Get in touch with us for any other queries.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+918291902662"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Call Us
              </a>
              <a
                href="mailto:support@m2mferries.com"
                className="px-8 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
