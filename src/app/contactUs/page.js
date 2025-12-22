"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

            <div className="bg-green-700 text-white p-10 md:w-2/5 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
                <p className="text-green-100 mb-8 leading-relaxed">
                  Have questions about our products or delivery? We're here to help you get the best dairy experience.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <span className="text-2xl w-8 h-8 flex items-center justify-center bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">📍</span>
                    <div>
                      <h3 className="font-semibold text-lg">Visit Us</h3>
                      <p className="text-green-100 text-sm">Sukedhara<br />Kathmandu, Nepal</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <span className="text-2xl w-8 h-8 flex items-center justify-center bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">📞</span>
                    <div>
                      <h3 className="font-semibold text-lg">Call Us</h3>
                      <p className="text-green-100 text-sm">+977 9800000000</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <span className="text-2xl w-8 h-8 flex items-center justify-center bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">✉️</span>
                    <div>
                      <h3 className="font-semibold text-lg">Email Us</h3>
                      <p className="text-green-100 text-sm">contact@dairyghar.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-12">
                <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider opacity-80">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-green-700 transition-all transform hover:-translate-y-1" aria-label="Facebook">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-green-700 transition-all transform hover:-translate-y-1" aria-label="Instagram">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.409-.06 3.809-.06zm1.472 4.961h-2.916a8.315 8.315 0 00-2.62.685c-1.71.686-2.999 1.975-3.685 3.685-.467 1.168-.685 2.768-.685 6.007v.575c0 3.24.218 4.84.685 6.007.686 1.71 1.975 2.999 3.685 3.685 1.168.467 2.768.685 6.007.685h.575c3.24 0 4.84-.218 6.007-.685 1.71-.686 2.999-1.975 3.685-3.685.467-1.168.685-2.768.685-6.007v-.575c0-3.24-.218-4.84-.685-6.007-.686-1.71-1.975-2.999-3.685-3.685-1.168-.467-2.768-.685-6.007-.685zM12 7.692a4.308 4.308 0 110 8.615 4.308 4.308 0 010-8.615zm0 2.215a2.093 2.093 0 100 4.185 2.093 2.093 0 000-4.185zm6.769-3.538a1.231 1.231 0 110 2.462 1.231 1.231 0 010-2.462z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-green-600 rounded-full opacity-50 z-0"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-green-800 rounded-full opacity-50 z-0"></div>
            </div>

            <div className="p-10 md:w-3/5">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-4">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">Thank you for contacting us. We will get back to you shortly.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-green-600 font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                      rows="4"
                      required
                      className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
