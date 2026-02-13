"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Animated Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/30 to-green-500/30 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse-slow"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Floating Badge */}
        <div className="inline-block mb-8 animate-bounce-slow">
          <div className="glass-effect px-6 py-3 rounded-full">
            <span className="multicolor-text font-semibold">
              🌿 100% Organic & Natural
            </span>
          </div>
        </div>

        {/* Main Title with 3D effect */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 perspective-1000">
          <div className="transform transition-all duration-500 hover:rotate-y-10 preserve-3d">
            <span className="block multicolor-text animate-gradient">
              Hafiz Sajid
            </span>
            <span className="block text-white mt-2 text-4xl md:text-6xl">
              Organic Herbs
            </span>
          </div>
        </h1>

        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-float">
          Discover the power of nature with our premium collection of 
          <span className="multicolor-text font-semibold"> organic herbs </span> 
          cultivated with love and care
        </p>

        {/* Multicolored Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Link
            href="/shop"
            className="group relative px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-gradient" />
            <span className="relative text-white font-bold text-lg">
              Shop Now 🌿
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </Link>

          <Link
            href="/about"
            className="group relative px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-110"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 animate-gradient" />
            <span className="relative text-white font-bold text-lg">
              Learn More →
            </span>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: "🌱", title: "100% Organic", desc: "Certified natural herbs" },
            { icon: "✨", title: "Premium Quality", desc: "Hand-picked selection" },
            { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
          ].map((feature, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 transform transition-all duration-500 hover:scale-105 hover:rotate-2 animate-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-4xl mb-3 animate-bounce-slow">{feature.icon}</div>
              <h3 className="text-xl font-semibold multicolor-text mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-pink-500 to-purple-500 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </div>
  );
}