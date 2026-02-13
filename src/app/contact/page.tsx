"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-6">
          <span className="multicolor-text">Contact Us</span>
        </h1>
        <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Phone */}
          <div className="glass-effect rounded-2xl p-6 text-center transform transition-all duration-500 hover:scale-105 animate-float">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
            <p className="text-gray-400 mb-1">+92 300 1234567</p>
            <p className="text-gray-400">+92 321 7654321</p>
            <p className="text-xs text-gray-500 mt-3">Mon-Fri 9am-6pm</p>
          </div>

          {/* Email */}
          <div className="glass-effect rounded-2xl p-6 text-center transform transition-all duration-500 hover:scale-105 animate-float" style={{ animationDelay: "0.2s" }}>
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
            <p className="text-gray-400 mb-1">info@hafizsajidorganic.com</p>
            <p className="text-gray-400">support@hafizsajidorganic.com</p>
            <p className="text-xs text-gray-500 mt-3">24/7 Support</p>
          </div>

          {/* Location */}
          <div className="glass-effect rounded-2xl p-6 text-center transform transition-all duration-500 hover:scale-105 animate-float" style={{ animationDelay: "0.4s" }}>
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
            <p className="text-gray-400 mb-1">123 Organic Street</p>
            <p className="text-gray-400">Karachi, Pakistan</p>
            <p className="text-xs text-gray-500 mt-3">Visit by appointment</p>
          </div>
        </div>
      </div>

      {/* Map & Form Section */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="glass-effect rounded-3xl p-6 h-[500px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10" />
            
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
              <div className="text-8xl mb-6 animate-bounce">🗺️</div>
              <h3 className="text-2xl font-bold text-white mb-4">Find Us Here</h3>
              <p className="text-gray-400 mb-6 max-w-xs">
                123 Organic Street, Block 5, Clifton, Karachi, Pakistan
              </p>
              
              {/* Map Placeholder with Animation */}
              <div className="w-full h-48 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 rounded-2xl border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="text-sm text-gray-400">Interactive Map Coming Soon</p>
                  <p className="text-xs text-gray-500 mt-2">Click to get directions</p>
                </div>
              </div>
              
              {/* Direction Button */}
              <button className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-sm hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Get Directions
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-effect rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
            
            {/* Success Message */}
            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center animate-pulse">
                ✓ Thank you for your message! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="Enter your email"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Subject Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                >
                  <option value="" disabled>Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Related</option>
                  <option value="product">Product Information</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative py-4 rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
                <span className="relative text-white font-bold text-lg flex items-center justify-center space-x-2">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Additional Info */}
            <div className="mt-6 text-center text-sm text-gray-400">
              <p>We typically respond within 24 hours</p>
              <p className="mt-2">📱 Available on WhatsApp for quick responses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-12">
        <div className="glass-effect rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-white text-center mb-6">Business Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold multicolor-text mb-2">Monday - Friday</h3>
              <p className="text-gray-300">9:00 AM - 6:00 PM</p>
              <p className="text-xs text-gray-500">Customer Support</p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold multicolor-text mb-2">Saturday</h3>
              <p className="text-gray-300">10:00 AM - 4:00 PM</p>
              <p className="text-xs text-gray-500">Limited Support</p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold multicolor-text mb-2">Sunday</h3>
              <p className="text-gray-300">Closed</p>
              <p className="text-xs text-gray-500">Email Support Only</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Link */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-8 text-center">
        <p className="text-gray-400">
          For quick answers, check our{' '}
          <Link href="/faqs" className="text-purple-400 hover:text-purple-300 transition-colors duration-300">
            Frequently Asked Questions
          </Link>
        </p>
      </div>
    </div>
  );
}