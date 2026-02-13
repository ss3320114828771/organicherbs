"use client";

import { useState } from "react";

interface CategoryButtonsProps {
  onCategoryChange: (category: string) => void;
}

export default function CategoryButtons({ onCategoryChange }: CategoryButtonsProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Products", icon: "🌿" },
    { id: "medicinal", name: "Medicinal Herbs", icon: "💊" },
    { id: "culinary", name: "Culinary Herbs", icon: "🍳" },
    { id: "tea", name: "Tea Herbs", icon: "🍵" },
    { id: "aromatic", name: "Aromatic Herbs", icon: "🌸" },
  ];

  const handleClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center mb-12">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleClick(category.id)}
          className={`group relative px-6 py-3 rounded-full overflow-hidden transition-all duration-500 transform hover:scale-110 ${
            activeCategory === category.id
              ? "shadow-2xl scale-105"
              : ""
          }`}
        >
          {/* Animated Gradient Background */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-opacity duration-500 ${
              activeCategory === category.id
                ? "opacity-100 animate-gradient"
                : "opacity-0 group-hover:opacity-50"
            }`}
          />
          
          {/* Static Background for non-active */}
          <div
            className={`absolute inset-0 glass-effect transition-opacity duration-500 ${
              activeCategory === category.id ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Content */}
          <span className="relative z-10 flex items-center space-x-2">
            <span className="text-xl">{category.icon}</span>
            <span
              className={`font-semibold transition-colors duration-300 ${
                activeCategory === category.id
                  ? "text-white"
                  : "text-gray-300 group-hover:text-white"
              }`}
            >
              {category.name}
            </span>
          </span>

          {/* 3D Hover Effect */}
          <div
            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            style={{
              transform: "translateZ(20px)",
            }}
          />
        </button>
      ))}
    </div>
  );
}