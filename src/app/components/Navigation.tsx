"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="relative w-full text-white overflow-hidden">
      {/* Background image with green wash effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2000&auto=format&fit=crop')",
        }}
      >
        {/* Green wash overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/60 via-emerald-800/50 to-zinc-900/70"></div>
      </div>
      
      {/* Dark overlay with blur effect */}
      <div className="absolute inset-0 bg-zinc-900/75 backdrop-blur-sm"></div>
      
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 md:py-5">
        {/* Logo and Company Name - Left Side */}
        <Link
          href="/"
          className="flex items-center gap-3 z-10"
        >
          {/* Placeholder for logo - user will replace this */}
          <div className="flex h-10 w-10 items-center justify-center rounded bg-white/10 text-2xl">
            🌴
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-semibold leading-tight md:text-2xl">
              Palmetto
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/80 md:text-xs">
              Pressure Clean
            </span>
          </div>
        </Link>

        {/* Desktop Navigation and Contact Info - Right Side */}
        <div className="hidden lg:flex items-center gap-8">
          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              About
            </Link>
            <Link
              href="/residential-services"
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              Residential Services
            </Link>
            <Link
              href="/commercial-services"
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              Commercial Services
            </Link>
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-col items-end gap-1 border-l border-white/20 pl-6">
            <a
              href="tel:8034677887"
              className="text-sm font-medium text-white hover:text-white/80 transition-colors"
            >
              803.467.7887
            </a>
            <a
              href="mailto:info@PalmettoPressureClean.com"
              className="text-xs text-white/80 hover:text-white transition-colors"
            >
              info@PalmettoPressureClean.com
            </a>
            <Link
              href="/contact"
              className="text-xs text-white/80 hover:text-white transition-colors underline"
            >
              Pay Bill
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden z-10 flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-all ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-all ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-all ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute inset-x-0 top-full z-20 bg-zinc-900/95 backdrop-blur-md border-t border-white/10 transition-all duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-6 space-y-4">
          {/* Mobile Navigation Links */}
          <div className="flex flex-col gap-4">
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-white/90 transition-colors hover:text-white py-2"
            >
              About
            </Link>
            <Link
              href="/residential-services"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-white/90 transition-colors hover:text-white py-2"
            >
              Residential Services
            </Link>
            <Link
              href="/commercial-services"
              onClick={() => setIsMenuOpen(false)}
              className="text-base font-medium text-white/90 transition-colors hover:text-white py-2"
            >
              Commercial Services
            </Link>
          </div>

          {/* Mobile Contact Info */}
          <div className="pt-4 border-t border-white/10 space-y-2">
            <a
              href="tel:8034677887"
              className="block text-sm font-medium text-white hover:text-white/80 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              803.467.7887
            </a>
            <a
              href="mailto:info@PalmettoPressureClean.com"
              className="block text-xs text-white/80 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              info@PalmettoPressureClean.com
            </a>
            <Link
              href="/contact"
              className="block text-xs text-white/80 hover:text-white transition-colors underline"
              onClick={() => setIsMenuOpen(false)}
            >
              Pay Bill
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

