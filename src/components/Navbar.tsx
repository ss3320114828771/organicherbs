"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 glass-effect shadow-2xl"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo with 3D animation */}
          <Link href="/" className="group perspective-1000">
            <div className="relative transform transition-all duration-700 group-hover:rotate-y-180 preserve-3d">
              <div className="backface-hidden">
                <h1 className="text-2xl md:text-3xl font-bold">
                  <span className="multicolor-text">Hafiz Sajid</span>
                  <span className="text-white"> Syed</span>
                </h1>
                <p className="text-xs text-gray-300 -mt-1">Organic Herbs</p>
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  pathname === link.href
                    ? "multicolor-text"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    pathname === link.href ? "scale-x-100" : ""
                  }`}
                />
              </Link>
            ))}
            
            {/* Cart Icon with Animation */}
            <Link
              href="/cart"
              className="relative group perspective-1000"
            >
              <div className="relative p-2 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 animate-glow">
                <svg
                  className="w-6 h-6 text-white transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white animate-bounce">
                  3
                </span>
              </div>
            </Link>

            {/* Admin Login */}
            <Link
              href="/admin/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 focus:outline-none"
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span
                className={`block w-6 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 transform transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1"
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 mt-1 transition-all duration-300 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-gradient-to-r from-blue-500 to-pink-500 mt-1 transform transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-500 overflow-hidden ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="glass-effect rounded-2xl p-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-center transition-all duration-300 ${
                  pathname === link.href
                    ? "bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white"
                    : "text-gray-300 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="flex justify-between items-center pt-2">
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className="relative p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </Link>
              
              <Link
                href="/admin/login"
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}