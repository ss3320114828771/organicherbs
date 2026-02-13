import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="relative bg-gradient-to-b from-transparent to-gray-900/50 pt-20 pb-8 mt-20">
      {/* Animated Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden -translate-y-[99%]">
        <svg
          className="relative block w-full h-16 md:h-24"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-current text-purple-900/20"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="multicolor-text">Hafiz Sajid</span>
              <span className="text-white"> Syed</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing premium organic herbs for a healthier and more natural lifestyle since 2010.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons */}
              {["facebook", "twitter", "instagram", "pinterest"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:scale-110 transition-all duration-300 group"
                >
                  <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    {social === "facebook" && "f"}
                    {social === "twitter" && "𝕏"}
                    {social === "instagram" && "📷"}
                    {social === "pinterest" && "📌"}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: "About Us", path: "/about" },
                { name: "Shop", path: "/shop" },
                { name: "Contact", path: "/contact" },
                { name: "FAQs", path: "/faqs" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-gray-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Categories</h4>
            <ul className="space-y-2">
              {[
                "Medicinal Herbs",
                "Culinary Herbs",
                "Tea Herbs",
                "Aromatic Herbs",
              ].map((category) => (
                <li key={category}>
                  <Link
                    href={`/shop?category=${category.toLowerCase().replace(" ", "-")}`}
                    className="text-gray-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Stay Updated</h4>
            <p className="text-gray-400 text-sm">
              Subscribe to get special offers and updates
            </p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all duration-300"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold hover:shadow-lg transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Hafiz Sajid Syed Organic Herbs. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center space-x-3">
              <span className="text-gray-400 text-sm">We Accept:</span>
              <div className="flex space-x-2">
                {["Visa", "Mastercard", "PayPal", "Apple Pay"].map((method) => (
                  <span
                    key={method}
                    className="px-2 py-1 text-xs rounded-md glass-effect text-gray-300"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-4 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors duration-300">
                Terms
              </Link>
              <Link href="/shipping" className="text-gray-400 hover:text-white transition-colors duration-300">
                Shipping
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-20 right-0 w-40 h-40 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-full blur-3xl" />
    </footer>
  );
}