"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-md border-b border-cream-dark">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-coral rounded-lg flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <span className="text-xl font-bold text-dark-green">
            Protek <span className="text-coral">Roofing & Solar</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#how-it-works"
            className="text-olive-light hover:text-coral transition-colors font-medium"
          >
            How It Works
          </a>
          <a
            href="#promises"
            className="text-olive-light hover:text-coral transition-colors font-medium"
          >
            Our Promise
          </a>
          <a
            href="#testimonials"
            className="text-olive-light hover:text-coral transition-colors font-medium"
          >
            Testimonials
          </a>
          <a
            href="#faq"
            className="text-olive-light hover:text-coral transition-colors font-medium"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="bg-coral hover:bg-coral-dark text-white px-6 py-2.5 rounded-full font-semibold transition-colors"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-dark-green"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-white border-t border-cream-dark px-6 py-4 space-y-4">
          <a
            href="#how-it-works"
            className="block text-olive-light hover:text-coral font-medium"
            onClick={() => setMenuOpen(false)}
          >
            How It Works
          </a>
          <a
            href="#promises"
            className="block text-olive-light hover:text-coral font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Our Promise
          </a>
          <a
            href="#testimonials"
            className="block text-olive-light hover:text-coral font-medium"
            onClick={() => setMenuOpen(false)}
          >
            Testimonials
          </a>
          <a
            href="#faq"
            className="block text-olive-light hover:text-coral font-medium"
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="block bg-coral text-white text-center px-6 py-2.5 rounded-full font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Get a Quote
          </a>
        </div>
      )}
    </nav>
  );
}
