"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

export default function ProductsLayout({ children }) {
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProductsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">

      {/* NAVBAR (same as homepage) */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
        <div className="rounded-full border border-gray-200 bg-white/80 backdrop-blur-xl shadow-xl px-6 py-3 flex items-center justify-between">

          <Link href="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-600 flex items-center justify-center">
              <span className="font-bold text-white text-xs">M</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">Mikasi</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">

            {/* DROPDOWN */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                className="hover:text-emerald-500 flex items-center gap-1"
              >
                Products{" "}
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${
                    isProductsDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isProductsDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50">

                  <Link href="/products/remittance" className="block px-4 py-2 hover:bg-gray-100">Remittance</Link>
                  <Link href="/products/funeral-cover" className="block px-4 py-2 hover:bg-gray-100">Funeral Cover</Link>
                  <Link href="/products/mikasi-card" className="block px-4 py-2 hover:bg-gray-100">Mikasi Card</Link>
                  <Link href="/products/loans" className="block px-4 py-2 hover:bg-gray-100">Instant Loans</Link>
                  <Link href="/products/save" className="block px-4 py-2 hover:bg-gray-100">Mikasi Save</Link>
                  <Link href="/products/mikasipay" className="block px-4 py-2 hover:bg-gray-100">MikasiPay</Link>

                </div>
              )}
            </div>

            <Link href="/#features" className="hover:text-emerald-500">Why Us</Link>
            <Link href="/#corridors" className="hover:text-emerald-500">Rates</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="hidden sm:inline-flex text-sm text-gray-600 hover:text-gray-900">
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="px-5 py-2 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-emerald-500 transition-all"
            >
              Get Started
            </Link>
          </div>

        </div>
      </nav>

      {/* CONTENT */}
      <div className="pt-40 pb-24 px-6">{children}</div>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">

            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
                <span className="font-bold text-white text-xs">M</span>
              </div>
              <span className="text-xl font-bold text-gray-800">Mikasi Money</span>
            </div>

            <div className="flex gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-emerald-600">Privacy</a>
              <a href="#" className="hover:text-emerald-600">Terms</a>
              <a href="#" className="hover:text-emerald-600">Licenses</a>
              <a href="#" className="hover:text-emerald-600">Contact</a>
            </div>

            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Mikasi Financial Technologies.
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}
