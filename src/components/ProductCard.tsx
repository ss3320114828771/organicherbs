"use client";

import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

export default function ProductCard({ id, name, price, image, category, rating }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative rounded-2xl overflow-hidden transition-all duration-700 transform preserve-3d ${
          isHovered ? "rotate-y-10 scale-105" : ""
        }`}
      >
        {/* Image Container with Gradient Border */}
        <div className="relative aspect-square overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-75 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-20">
            <span className="glass-effect px-4 py-2 rounded-full text-xs font-semibold text-white">
              {category}
            </span>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 z-20 flex items-center space-x-1 glass-effect px-3 py-1 rounded-full">
            <span className="text-yellow-400">★</span>
            <span className="text-white text-sm">{rating}</span>
          </div>

          {/* Price Tag */}
          <div className="absolute bottom-4 left-4 z-20">
            <span className="glass-effect px-4 py-2 rounded-full text-lg font-bold multicolor-text">
              ${price}
            </span>
          </div>

          {/* Quick View Button */}
          <div
            className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-all duration-500 z-30 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <Link
              href={`/product/${id}`}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white font-semibold transform hover:scale-110 transition-all duration-300 hover:shadow-2xl"
            >
              Quick View
            </Link>
          </div>
        </div>

        {/* Product Info */}
        <div className="glass-effect p-4">
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:multicolor-text transition-all duration-300">
            {name}
          </h3>
          
          {/* Add to Cart Button */}
          <button className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-xl relative overflow-hidden group/btn">
            <span className="relative z-10">Add to Cart</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
}