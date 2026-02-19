import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | M2M Ferries',
  description: 'Read our privacy policy to understand how we protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="text-blue-100 mt-2">Your privacy is important to us</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none space-y-6 text-gray-700">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Policy of M2M Ferries</h2>
              <p className="text-sm text-gray-600 mb-6">
                Last Updated: January 2026
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Introduction</h3>
              <p>
                M2M Ferries ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and mobile application.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Information We Collect</h3>
              <p className="mb-2">We may collect information about you in a variety of ways:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Personal Information:</strong> Name, email address, phone number, address, date of birth, and identification details during booking</li>
                <li><strong>Payment Information:</strong> Credit/debit card details, digital wallet information (processed securely through payment gateways)</li>
                <li><strong>Travel Information:</strong> Booking history, preferences, and travel patterns</li>
                <li><strong>Technical Information:</strong> IP address, browser type, device type, and browsing activity</li>
                <li><strong>Communication:</strong> Feedback, reviews, and customer support inquiries</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Use of Information</h3>
              <p className="mb-2">We use the information we collect for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Processing and confirming your ferry bookings</li>
                <li>Sending booking confirmations and travel updates</li>
                <li>Providing customer support and responding to inquiries</li>
                <li>Processing payments and managing refunds</li>
                <li>Improving our services and user experience</li>
                <li>Sending promotional offers and newsletters (with your consent)</li>
                <li>Complying with legal obligations</li>
                <li>Preventing fraud and ensuring security</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Data Protection</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We implement industry-standard security measures to protect your personal information</li>
                <li>Your sensitive data is encrypted during transmission</li>
                <li>We limit access to personal information to authorized employees only</li>
                <li>While we strive to protect your data, no method of transmission over the internet is 100% secure</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Information Sharing</h3>
              <p className="mb-2">We do not sell, rent, or lease your personal information to third parties. However, we may share information with:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Payment processors and financial institutions (for payment processing)</li>
                <li>Service providers who assist us in operating our website and providing services</li>
                <li>Law enforcement agencies (when required by law)</li>
                <li>Third parties with your explicit consent</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Cookies and Tracking</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>We use cookies to enhance your browsing experience</li>
                <li>Cookies help us remember your preferences and track usage patterns</li>
                <li>You can disable cookies through your browser settings</li>
                <li>We use analytics tools to understand how visitors use our website</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Your Rights</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent for data processing</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, please contact us at support@m2mferries.com
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Data Retention</h3>
              <p>
                We retain your personal information as long as necessary to fulfill the purposes for which it was collected, typically for the duration of your customer relationship and as required by applicable laws. After that period, we securely delete or anonymize the information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Children's Privacy</h3>
              <p>
                Our services are not directed to individuals under 13 years of age. We do not knowingly collect personal information from children under 13. If we learn that we have collected personal information from a child under 13, we will promptly delete such information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Third-Party Links</h3>
              <p>
                Our website and app may contain links to third-party websites. We are not responsible for the privacy practices of external sites. We encourage you to review the privacy policies of any third-party services before providing your information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">11. Policy Changes</h3>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last Updated" date. Your continued use of our services following the posting of changes constitutes your acceptance of the revised Policy.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">12. Contact Us</h3>
              <p className="mb-2">
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="mt-4 ml-4">
                <p><strong>Email:</strong> support@m2mferries.com</p>
                <p><strong>Phone:</strong> +91 8291902662</p>
                <p><strong>Address:</strong> Ferry Wharf, Bhaucha Dhakka, Mumbai - 400010, MH</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
