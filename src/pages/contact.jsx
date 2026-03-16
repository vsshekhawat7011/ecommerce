import React from "react";

export default function Contact() {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Contact VS Mart</h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Have questions or need help with your order? Our team is here to
            assist you. Reach out to us anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Form */}
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border p-3 rounded-lg"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#0C4C8B] text-white py-3 rounded-lg hover:bg-blue-900 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📍 Address</h3>
              <p className="text-gray-600">
                VS Mart, Main Market Road, Rajasthan, India
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📞 Phone</h3>
              <p className="text-gray-600">+91 8742874231</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📧 Email</h3>
              <p className="text-gray-600">support@vsmart.com</p>
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=rajasthan&output=embed"
                className="w-full h-60 border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

