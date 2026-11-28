"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";

// Data for submenu, with comingSoon support
const produkSubmenu = [
  {
    label: "Undangan Pernikahan",
    href: "/product/productinvitation",
    comingSoon: false,
  },
  {
    label: "Save The Date",
    href: "/product/save-the-date",
    comingSoon: true,
  },
  {
    label: "Undangan 3D",
    href: "/product/undangan-3d",
    comingSoon: true,
  },
  {
    label: "Undangan Video",
    href: "/product/undangan-video",
    comingSoon: true,
  },
  {
    label: "Produk Lainnya",
    href: "/product/lainnya",
    comingSoon: false,
  },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo (adjusted to use /logo/wedesign.png from public, responsive size) */}
          <Link
            href="/"
            className="flex items-center space-x-2 group"
            aria-label="Wedesignku Home"
          >
            <div className="flex items-center">
              <img
                src="/assets/images/logo/wedesign.png"
                alt="Wedesignku logo"
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 object-contain transition-all"
                style={{
                  minWidth: "2rem",
                  minHeight: "2rem",
                  maxHeight: "2.5rem",
                }}
              />
            </div>
            <span
              className="font-bold text-gray-900 group-hover:text-green-600 transition-colors"
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
              }}
            >
              Wedesignku
            </span>
          </Link>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Home
            </Link>

            {/* Produk Digital Dropdown */}
            <div className="relative group">
              <Link
                href="/product"
                className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium transition-colors relative"
              >
                <span>Produk Digital</span>
                {/* * Label NEW hijau di sudut */}
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  NEW
                </span>
                <ChevronDown className="w-4 h-4" />
              </Link>

              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {produkSubmenu.map((item, idx) =>
                    item.label === "Produk Lainnya" ? (
                      <React.Fragment key={item.label}>
                        <div className="border-t border-gray-200 my-1"></div>
                        <Link
                          href={item.href}
                          className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group/item relative"
                        >
                          <span className="font-medium">{item.label}</span>
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </Link>
                      </React.Fragment>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={`flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors group/item relative`}
                      >
                        <span className="font-medium flex items-center">
                          {item.label}
                          {item.comingSoon && (
                            <span
                              className="ml-2 bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded-full text-[10px] font-semibold border border-yellow-200 leading-tight"
                              style={{ lineHeight: "1.1", fontSize: "11px" }}
                            >
                              Coming Soon
                            </span>
                          )}
                        </span>
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                      </Link>
                    ),
                  )}
                </div>
              </div>
            </div>

            <Link
              href="/mitra"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Gabung Mitra
            </Link>

            <Link
              href="/blog"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Blog
            </Link>

            <Link
              href="/tentang-kami"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Tentang Kami
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-700 hover:text-gray-900">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
