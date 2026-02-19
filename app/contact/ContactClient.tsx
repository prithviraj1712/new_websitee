"use client";

import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="text-white py-8" style={{background: 'linear-gradient(to right, #003456, #001a2e)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2" style={{color: '#f1c257'}}>We'd love to hear from you</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <div className="rounded-lg p-6 text-center" style={{backgroundColor: '#f1c257', color: '#003456'}}>
              <Phone className="h-8 w-8 mx-auto mb-4" style={{color: '#003456'}} />
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <a
                href="tel:+918291902662"
                className="font-semibold"
                style={{color: '#003456'}}
              >
                +91 8291902662
              </a>
            </div>

            {/* Email */}
            <div className="rounded-lg p-6 text-center" style={{backgroundColor: '#f1c257', color: '#003456'}}>
              <Mail className="h-8 w-8 mx-auto mb-4" style={{color: '#003456'}} />
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <a
                href="mailto:support@m2mferries.com"
                className="font-semibold"
                style={{color: '#003456'}}
              >
                support@m2mferries.com
              </a>
            </div>

            {/* Location */}
            <div className="rounded-lg p-6 text-center" style={{backgroundColor: '#f1c257', color: '#003456'}}>
              <MapPin className="h-8 w-8 mx-auto mb-4" style={{color: '#003456'}} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Location</h3>
              <p className="text-gray-600 text-sm">Ferry Wharf, Bhaucha Dhakka, Mumbai</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg"
                    style={{borderColor: '#003456'}}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg"
                    style={{borderColor: '#003456'}}
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg"
                    style={{borderColor: '#003456'}}
                    placeholder="+91 9876543210"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg"
                    style={{borderColor: '#003456'}}
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border rounded-lg"
                    style={{borderColor: '#003456'}}
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 text-white rounded-lg transition-colors font-semibold flex items-center justify-center gap-2"
                  style={{backgroundColor: '#003456'}}
                >
                  <Send size={18} />
                  Send Message
                </button>

                {submitted && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                    Thank you! We'll get back to you soon.
                  </div>
                )}
              </form>
            </div>

            {/* Info & Map */}
            <div>
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Visit Our Terminals</h2>
              
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Mumbai Terminal</h3>
                <p className="text-gray-600 mb-2">Ferry Wharf, Bhaucha Dhakka</p>
                <p className="text-gray-600 mb-4">Mumbai - 400010, MH</p>
                <a
                  href="https://goo.gl/maps/KLUkGuaNSJSX7RbW7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold"
                  style={{color: '#003456'}}
                >
                  Get Directions →
                </a>
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Mandwa Terminal</h3>
                <p className="text-gray-600 mb-2">Ropax Service Jetty, Mandwa Jetty Road</p>
                <p className="text-gray-600 mb-4">Mandwa - 402201, MH</p>
                <a
                  href="https://goo.gl/maps/KLUkGuaNSJSX7RbW7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold"
                  style={{color: '#003456'}}
                >
                  Get Directions →
                </a>
              </div>

              <div className="rounded-lg p-6 mt-8" style={{backgroundColor: '#f1c257', color: '#003456'}}>
                <h3 className="text-lg font-semibold mb-4">Business Hours</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span>Monday - Sunday:</span>
                    <span className="font-semibold">6:00 AM - 10:00 PM</span>
                  </li>
                  <li className="text-xs mt-4" style={{color: '#003456'}}>
                    Subject to weather conditions and operational requirements
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
