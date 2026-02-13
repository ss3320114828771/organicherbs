"use client";

import { useState } from "react";
import Link from "next/link";
import { products, categories, getProductsByCategory, formatPrice } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import CategoryButtons from "@/components/CategoryButtons";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  const productsPerPage = 8;

  // Filter products by category
  let filteredProducts = getProductsByCategory(selectedCategory);

  // Apply search filter
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply price filter
  filteredProducts = filteredProducts.filter(
    product => product.price >= priceRange[0] && product.price <= priceRange[1]
  );

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSortBy("featured");
    setPriceRange([0, 50]);
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Header */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
          <span className="multicolor-text">Shop Organic Herbs</span>
        </h1>
        <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto">
          Discover our premium collection of organic herbs, carefully curated for your wellness journey
        </p>
      </div>

      {/* Search Bar */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search herbs..."
            className="w-full px-6 py-4 pl-14 rounded-full glass-effect text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
          />
          <svg
            className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-300"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Buttons */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <CategoryButtons onCategoryChange={handleCategoryChange} />
      </div>

      {/* Filters Bar */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-8">
        <div className="glass-effect rounded-2xl p-4">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            {/* Results Count */}
            <div className="text-sm text-gray-400">
              Showing <span className="text-white font-semibold">{paginatedProducts.length}</span> of{" "}
              <span className="text-white font-semibold">{filteredProducts.length}</span> products
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name</option>
              </select>

              {/* Price Range */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-400">$</span>
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-16 px-2 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-purple-500"
                  min="0"
                  max="100"
                />
                <span className="text-gray-400">-</span>
                <span className="text-sm text-gray-400">$</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-16 px-2 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-purple-500"
                  min="0"
                  max="100"
                />
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors duration-300 ${
                    viewMode === "grid"
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                      : "bg-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors duration-300 ${
                    viewMode === "list"
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                      : "bg-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>

              {/* Clear Filters */}
              {(selectedCategory !== "all" || searchQuery || sortBy !== "featured" || priceRange[0] > 0 || priceRange[1] < 50) && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors duration-300"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid/List */}
      {paginatedProducts.length === 0 ? (
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="glass-effect rounded-3xl p-12 text-center">
            <div className="text-8xl mb-6 animate-float">🌿</div>
            <h2 className="text-2xl font-bold text-white mb-4">No Products Found</h2>
            <p className="text-gray-400 mb-8">Try adjusting your filters or search query</p>
            <button
              onClick={clearFilters}
              className="group relative inline-block px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
              <span className="relative text-white font-bold text-lg">Clear All Filters</span>
            </button>
          </div>
        </div>
      ) : viewMode === "grid" ? (
        // Grid View
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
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
      ) : (
        // List View
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="space-y-4">
            {paginatedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="block group"
              >
                <div className="glass-effect rounded-2xl p-4 transform transition-all duration-500 hover:scale-105 hover:rotate-1">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="sm:w-32 h-32 rounded-xl overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                        <h3 className="text-lg font-semibold text-white group-hover:multicolor-text transition-all duration-300">
                          {product.name}
                        </h3>
                        <span className="text-xl font-bold multicolor-text">
                          {formatPrice(product.price)}
                        </span>
                      </div>

                      <p className="text-sm text-gray-400 mb-2 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs px-2 py-1 rounded-full glass-effect text-gray-300">
                          {product.category}
                        </span>
                        <div className="flex items-center">
                          <span className="text-yellow-400 mr-1">★</span>
                          <span className="text-sm text-gray-300">{product.rating}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          product.inStock 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-8">
          <div className="flex justify-center items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-lg glass-effect text-white hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ←
            </button>
            
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-lg transition-all duration-300 ${
                  currentPage === i + 1
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                    : "glass-effect text-white hover:scale-105"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-lg glass-effect text-white hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* Category Quick Links */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-16">
        <h2 className="text-xl font-bold text-white text-center mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className="glass-effect rounded-xl p-4 text-center transform transition-all duration-500 hover:scale-105 group"
            >
              <div className="text-3xl mb-2 group-hover:animate-bounce">{category.icon}</div>
              <h3 className="text-sm font-semibold text-white mb-1">{category.name}</h3>
              <p className="text-xs text-gray-400">{category.count} Products</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}