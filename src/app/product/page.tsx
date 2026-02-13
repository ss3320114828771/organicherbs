"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products, getProductById, getRelatedProducts, formatPrice } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function ProductPage() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const product = getProductById(productId);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<"description" | "benefits" | "usage">("description");

  // If product not found
  if (!product) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6 animate-float">😕</div>
          <h1 className="text-3xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-gray-400 mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <Link
            href="/shop"
            className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
            <span className="relative text-white font-bold text-lg">Back to Shop</span>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product.category, product.id);
  const productImages = [product.image, ...products.slice(0, 3).map(p => p.image)]; // Simulate multiple images

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const addToCart = () => {
    console.log(`Added ${quantity} × ${product.name} to cart`);
    // Here you would typically dispatch to cart state/context
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-white transition-colors duration-300">Home</Link>
          <span>›</span>
          <Link href="/shop" className="hover:text-white transition-colors duration-300">Shop</Link>
          <span>›</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-white transition-colors duration-300">
            {product.category}
          </Link>
          <span>›</span>
          <span className="text-white">{product.name}</span>
        </div>
      </div>

      {/* Product Main Section */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="glass-effect rounded-3xl p-4 aspect-square relative overflow-hidden group">
              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl transform transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.rating >= 4.8 && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-semibold">
                    ⭐ Featured
                  </span>
                )}
                {!product.inStock && (
                  <span className="px-3 py-1 rounded-full bg-red-500/90 text-white text-xs font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`glass-effect rounded-xl p-2 aspect-square overflow-hidden transition-all duration-300 ${
                    selectedImage === index 
                      ? "ring-2 ring-purple-500 scale-105" 
                      : "hover:scale-105"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Rating */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="px-4 py-2 rounded-full glass-effect text-sm text-gray-300">
                {product.category}
              </span>
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${
                        i < Math.floor(product.rating) 
                          ? "text-yellow-400" 
                          : i < product.rating 
                          ? "text-yellow-400/50" 
                          : "text-gray-600"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-400">({product.rating})</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline space-x-3">
              <span className="text-4xl font-bold multicolor-text">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.price * 1.2)}
              </span>
              <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                Save 20%
              </span>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className={`text-sm ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Short Description */}
            <p className="text-gray-300 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Quantity:</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={decreaseQuantity}
                  disabled={!product.inStock}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  -
                </button>
                <span className="w-12 text-center text-white font-semibold">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  disabled={!product.inStock}
                  className="w-10 h-10 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={addToCart}
                disabled={!product.inStock}
                className="flex-1 group relative py-4 rounded-xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
                <span className="relative text-white font-bold text-lg flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span>Add to Cart</span>
                </span>
              </button>

              <button className="flex-1 py-4 rounded-xl glass-effect text-white font-bold text-lg hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>Wishlist</span>
              </button>
            </div>

            {/* Product Meta */}
            <div className="border-t border-white/10 pt-6 space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-400">Category:</span>
                <Link 
                  href={`/shop?category=${product.category}`}
                  className="text-purple-400 hover:text-purple-300 transition-colors duration-300"
                >
                  {product.category}
                </Link>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-400">SKU:</span>
                <span className="text-white">ORG-{product.id.toString().padStart(4, '0')}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <span className="text-gray-400">Share:</span>
                <div className="flex space-x-2">
                  {["facebook", "twitter", "pinterest"].map((social) => (
                    <button
                      key={social}
                      className="w-8 h-8 rounded-full glass-effect flex items-center justify-center hover:scale-110 transition-transform duration-300"
                    >
                      <span className="text-xs text-gray-400 hover:text-white transition-colors duration-300">
                        {social === "facebook" && "f"}
                        {social === "twitter" && "𝕏"}
                        {social === "pinterest" && "📌"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-white/10">
            {[
              { id: "description", label: "Description" },
              { id: "benefits", label: "Benefits" },
              { id: "usage", label: "How to Use" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
                className={`px-6 py-3 text-sm font-medium transition-all duration-300 relative ${
                  selectedTab === tab.id
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-300"
                }`}
              >
                {tab.label}
                {selectedTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-purple-500" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 p-6 glass-effect rounded-2xl">
            {selectedTab === "description" && (
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed">{product.description}</p>
                <p className="text-gray-300 leading-relaxed">
                  Our organic {product.name} is carefully cultivated using traditional farming methods, 
                  ensuring the highest quality and potency. Each batch is hand-picked and processed 
                  to preserve its natural properties.
                </p>
              </div>
            )}

            {selectedTab === "benefits" && (
              <ul className="space-y-3">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-green-400 text-lg">✓</span>
                    <span className="text-gray-300">{benefit}</span>
                  </li>
                ))}
                <li className="flex items-start space-x-3">
                  <span className="text-green-400 text-lg">✓</span>
                  <span className="text-gray-300">100% organic and chemical-free</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-green-400 text-lg">✓</span>
                  <span className="text-gray-300">Sustainably harvested</span>
                </li>
              </ul>
            )}

            {selectedTab === "usage" && (
              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed">{product.usage}</p>
                <div className="mt-4 p-4 bg-white/5 rounded-xl">
                  <h4 className="text-white font-semibold mb-2">💡 Pro Tip:</h4>
                  <p className="text-sm text-gray-400">
                    For best results, store in a cool, dry place away from direct sunlight. 
                    Use within 6 months of opening.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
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
          </div>
        )}

        {/* Recently Viewed */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-4">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {products.slice(0, 5).map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group"
              >
                <div className="glass-effect rounded-xl p-2 text-center transform transition-all duration-300 hover:scale-105">
                  <div className="aspect-square rounded-lg overflow-hidden mb-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-white truncate">{product.name}</p>
                  <p className="text-xs multicolor-text">{formatPrice(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}