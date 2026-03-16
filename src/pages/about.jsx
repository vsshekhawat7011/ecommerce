import React from "react";

export default function About() {
  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">About VS Mart</h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            VS Mart is your one-stop destination for quality products at the
            best prices. We aim to provide a smooth and reliable online
            shopping experience with a wide range of products and fast delivery.
          </p>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1607083206968-13611e3d76db"
              alt="shopping"
              className="rounded-2xl shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Why Choose VS Mart?
            </h2>

            <p className="text-gray-600 mb-4">
              At VS Mart, we focus on delivering high-quality products
              with affordable prices. Our goal is to make online shopping
              simple, fast, and trustworthy for every customer.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li>✔ Wide range of products</li>
              <li>✔ Best price guarantee</li>
              <li>✔ Secure and easy checkout</li>
              <li>✔ Fast and reliable delivery</li>
              <li>✔ 24/7 customer support</li>
            </ul>
          </div>
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-14">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To provide customers with a seamless online shopping experience
              and deliver quality products at competitive prices.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To become a trusted ecommerce platform where customers can
              discover products easily and shop with confidence.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Our Promise</h3>
            <p className="text-gray-600">
              We promise quality products, transparent pricing,
              and excellent customer service for every shopper.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
