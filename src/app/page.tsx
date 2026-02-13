import Hero from "@/components/Hero";
import Link from "next/link";
import { products, categories, testimonials, blogPosts, getFeaturedProducts } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import CategoryButtons from "@/components/CategoryButtons";

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Featured Categories Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Shop by Category</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our wide range of organic herbs carefully categorized for your convenience
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.id}`}
              className="group relative perspective-1000"
            >
              <div className="relative rounded-2xl overflow-hidden transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-2 preserve-3d">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Glass Effect Container */}
                <div className="glass-effect p-8 text-center">
                  <div className="text-5xl mb-4 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:multicolor-text transition-all duration-300">
                    {category.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {category.description}
                  </p>
                  <span className="inline-block px-4 py-2 rounded-full bg-white/5 text-sm text-gray-300 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:text-white transition-all duration-300">
                    {category.count} Products
                  </span>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 rounded-2xl transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Featured Products</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hand-picked selection of our finest organic herbs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
              category={product.category}
              rating={product.rating}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
            <span className="relative text-white font-bold text-lg">
              View All Products →
            </span>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌱",
                title: "100% Organic",
                description: "All our herbs are certified organic and grown without pesticides"
              },
              {
                icon: "🚚",
                title: "Free Shipping",
                description: "Free shipping on orders over $50 within Pakistan"
              },
              {
                icon: "💯",
                title: "Quality Guarantee",
                description: "30-day money-back guarantee if you're not satisfied"
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="glass-effect rounded-2xl p-8 text-center transform transition-all duration-500 hover:scale-105 hover:rotate-1 animate-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-5xl mb-4 animate-bounce-slow">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">What Our Customers Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real reviews from our happy customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105 animate-float"
              style={{ animationDelay: `${index * 0.15}s` }}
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

      {/* Blog Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Latest from Our Blog</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tips, guides, and insights about organic herbs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group perspective-1000"
            >
              <div className="glass-effect rounded-2xl overflow-hidden transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-1 preserve-3d">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-2">{post.date}</p>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:multicolor-text transition-all duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
                  <p className="text-gray-500 text-xs">By {post.author}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-effect rounded-3xl p-12 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full blur-3xl" />
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="multicolor-text">Subscribe to Our Newsletter</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Get the latest updates on new products and upcoming sales
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all duration-300"
              />
              <button className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="multicolor-text">Follow Us on Instagram</span>
          </h2>
          <p className="text-gray-400 text-lg">@hafizsajidorganic</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={`/n${item}.jpeg`}
                alt={`Instagram post ${item}`}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                <span className="text-white text-sm">View on Instagram</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}