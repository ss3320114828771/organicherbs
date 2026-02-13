import Link from "next/link";
import { products, testimonials } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="multicolor-text">About Us</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover the story behind Hafiz Sajid Syed Organic Herbs and our commitment to providing the finest organic herbs for a healthier lifestyle
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="relative aspect-square rounded-2xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:rotate-2"
              >
                <img
                  src={`/n${item}.jpeg`}
                  alt={`Organic herbs ${item}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="multicolor-text">Our Story</span>
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Founded in 2010 by Hafiz Sajid Syed, our journey began with a simple mission: to provide pure, organic herbs that promote health and wellness. What started as a small family farm has grown into a trusted name in organic herbs across Pakistan.
            </p>
            <p className="text-gray-300 leading-relaxed">
              We believe in the power of nature and traditional wisdom combined with modern sustainable farming practices. Every herb we grow is nurtured with care, without the use of harmful pesticides or chemicals.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                  >
                    <img
                      src={`/n${item}.jpeg`}
                      alt="Team member"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white font-semibold">15+ Years Experience</p>
                <p className="text-gray-400 text-sm">In organic farming</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="glass-effect rounded-3xl p-8 transform transition-all duration-500 hover:scale-105">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To make organic, high-quality herbs accessible to everyone while promoting sustainable farming practices and supporting local communities.
            </p>
            <div className="mt-6 flex items-center space-x-2">
              {["🌱", "💚", "🌿"].map((icon, index) => (
                <span key={index} className="text-2xl animate-bounce" style={{ animationDelay: `${index * 0.1}s` }}>
                  {icon}
                </span>
              ))}
            </div>
          </div>

          {/* Vision Card */}
          <div className="glass-effect rounded-3xl p-8 transform transition-all duration-500 hover:scale-105">
            <div className="text-5xl mb-4">👁️</div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To become Pakistan's most trusted organic herb brand, recognized for quality, purity, and commitment to customer health.
            </p>
            <div className="mt-6 flex items-center space-x-2">
              {["⭐", "🌟", "✨"].map((icon, index) => (
                <span key={index} className="text-2xl animate-pulse" style={{ animationDelay: `${index * 0.2}s` }}>
                  {icon}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Our Core Values</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🌿",
              title: "Purity",
              description: "We never compromise on the purity of our herbs. No chemicals, no additives, just pure nature."
            },
            {
              icon: "🤝",
              title: "Integrity",
              description: "Honest and transparent in everything we do, from farming to customer service."
            },
            {
              icon: "🌍",
              title: "Sustainability",
              description: "Committed to eco-friendly practices that protect our planet for future generations."
            },
            {
              icon: "❤️",
              title: "Passion",
              description: "Driven by genuine love for herbs and their incredible benefits for human health."
            },
            {
              icon: "👥",
              title: "Community",
              description: "Supporting local farmers and giving back to communities that support us."
            },
            {
              icon: "📚",
              title: "Education",
              description: "Sharing knowledge about herbs and their traditional uses with our customers."
            }
          ].map((value, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-1 animate-float"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{value.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
              <p className="text-gray-400 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Meet Our Team</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Dedicated experts committed to bringing you the best organic herbs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Hafiz Sajid Syed",
              role: "Founder & Master Herbalist",
              image: "/n1.jpeg",
              experience: "25+ years"
            },
            {
              name: "Dr. Fatima Ahmed",
              role: "Head of Quality Control",
              image: "/n2.jpeg",
              experience: "15+ years"
            },
            {
              name: "Muhammad Ali",
              role: "Master Farmer",
              image: "/n3.jpeg",
              experience: "20+ years"
            },
            {
              name: "Ayesha Khan",
              role: "Customer Experience Lead",
              image: "/n4.jpeg",
              experience: "10+ years"
            }
          ].map((member, index) => (
            <div
              key={index}
              className="group perspective-1000"
            >
              <div className="glass-effect rounded-2xl overflow-hidden transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-1 preserve-3d">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:multicolor-text transition-all duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{member.role}</p>
                  <p className="text-xs text-gray-500">{member.experience} experience</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: "15+", label: "Years Experience", icon: "📅" },
            { number: "50+", label: "Herb Varieties", icon: "🌿" },
            { number: "10k+", label: "Happy Customers", icon: "😊" },
            { number: "100%", label: "Organic Certified", icon: "✅" }
          ].map((stat, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 text-center transform transition-all duration-500 hover:scale-105"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold multicolor-text mb-1">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">What People Say About Us</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don't just take our word for it
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${
                      i < testimonial.rating ? "text-yellow-400" : "text-gray-600"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-300 italic">"{testimonial.comment}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-effect rounded-3xl p-12 text-center relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full blur-3xl" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Ready to Start Your Organic Journey?</span>
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Explore our collection of premium organic herbs and experience the difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
              <span className="relative text-white font-bold text-lg">
                Shop Now
              </span>
            </Link>
            <Link
              href="/contact"
              className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
            >
              <div className="absolute inset-0 glass-effect" />
              <span className="relative text-white font-bold text-lg">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}