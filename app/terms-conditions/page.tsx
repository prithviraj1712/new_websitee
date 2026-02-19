import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | M2M Ferries',
  description: 'Read our terms and conditions for using M2M Ferries services.',
};

export default function TermsConditionsPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Terms & Conditions</h1>
          <p className="text-blue-100 mt-2">Please read carefully</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none space-y-6 text-gray-700">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Terms & Conditions of M2M Ferries</h2>
              <p className="text-sm text-gray-600 mb-6">
                Last Updated: January 2026
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h3>
              <p>
                By booking and using M2M Ferries services, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Booking and Payment</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>All bookings must be made through our official website, mobile app, or authorized agents</li>
                <li>Payment must be completed before ticket confirmation</li>
                <li>Prices are subject to change without prior notice</li>
                <li>Payment once made is non-refundable unless stated otherwise</li>
                <li>Children (3-12 years) are charged at 50% of adult fare</li>
                <li>Children below 3 years travel free (one free child per paying adult)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Cancellation Policy</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Cancellations are allowed up to 24 hours before departure</li>
                <li>Full refund will be provided for cancellations made 24 hours in advance</li>
                <li>Cancellations made within 24 hours are subject to 50% deduction</li>
                <li>No-show passengers forfeit their entire ticket amount</li>
                <li>Refunds will be processed within 5-7 business days</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Safety and Liability</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Passengers must comply with all safety instructions provided by the crew</li>
                <li>M2M Ferries is not responsible for lost, stolen, or damaged personal belongings</li>
                <li>Passengers travel at their own risk</li>
                <li>We are not liable for delays or cancellations due to weather or sea conditions</li>
                <li>All passengers must wear life jackets where required</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Vehicle Transportation</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Vehicle owners must provide valid registration and insurance documents</li>
                <li>M2M Ferries is not liable for damage to vehicles during transit</li>
                <li>Vehicles must be parked as per crew instructions</li>
                <li>Vehicle owners must be present during loading and unloading</li>
                <li>Oversize vehicles may incur additional charges</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Prohibited Items</h3>
              <p className="mb-2">The following items are strictly prohibited on board:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Firearms, explosives, and dangerous materials</li>
                <li>Hazardous chemicals and toxins</li>
                <li>Large quantities of alcohol</li>
                <li>Illegal drugs and controlled substances</li>
                <li>Weapons of any kind</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Passenger Conduct</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Passengers must be respectful and courteous to staff and fellow passengers</li>
                <li>Disruptive behavior may result in removal from the vessel</li>
                <li>Smoking is only allowed in designated areas</li>
                <li>Passengers under the influence of alcohol will not be allowed to board</li>
                <li>Loud music or noise is not permitted</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Pet Policy</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Pets are allowed in designated pet zones only</li>
                <li>Owners must provide valid vaccination certificates</li>
                <li>Pets must be kept under control at all times</li>
                <li>Additional charges apply for pet transportation</li>
                <li>Aggressive animals will not be allowed on board</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Intellectual Property</h3>
              <p>
                All content on the M2M Ferries website and app, including text, graphics, logos, and images, are the intellectual property of M2M Ferries. Unauthorized use is prohibited.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Limitation of Liability</h3>
              <p>
                M2M Ferries shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services, even if we have been advised of the possibility of such damages.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">11. Governing Law</h3>
              <p>
                These Terms & Conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts located in Mumbai.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">12. Changes to Terms</h3>
              <p>
                M2M Ferries reserves the right to modify these Terms & Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services constitutes acceptance of modified terms.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">13. Contact Us</h3>
              <p>
                If you have any questions or concerns about these Terms & Conditions, please contact us at:
              </p>
              <div className="mt-4 ml-4">
                <p><strong>Email:</strong> support@m2mferries.com</p>
                <p><strong>Phone:</strong> +91 8291902662</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
