import React from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/ui/floating-whatsapp";
import { Globe, ShoppingCart, Wallet } from "lucide-react";
// import StatsSection from "@/components/landing/sections/stats-section";
import KindProductSection from "@/components/landing/sections/kind-product-section";
import FeaturesSection from "@/components/landing/sections/features-section";
import PricingSection from "@/components/landing/sections/pricing-section";
import TestimonialsSection from "@/components/landing/sections/testimonials-section";
import ProfitEstimationSection from "@/components/landing/sections/profit-estimation-section";
import FAQSection from "@/components/landing/sections/faq-section";
import CTASection from "@/components/landing/sections/cta-section";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Section - Content */}
            <div className="space-y-8 relative z-10">
              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Bangun Bisnis Digital dengan Produk Undangan Eksklusif
              </h1>

              {/* Description */}
              <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
                Mulai bisnis undangan digital dengan brand dan website milik
                kamu sendiri. Bangun usaha undangan dan raih profit dengan
                dukungan platform kami.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/mitra"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Dapatkan Sekarang →
                </Link>
                <Link
                  href="/product"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-green-100 text-gray-900 border-2 border-white font-semibold rounded-full hover:bg-green-200 transition-all duration-300"
                >
                  Lihat Produk →
                </Link>
              </div>

              {/* Background Decorative Shapes */}
              <div className="absolute -z-10 -left-8 top-20 w-32 h-32 bg-green-100 rounded-full opacity-30 blur-2xl"></div>
              <div className="absolute -z-10 left-40 top-60 w-24 h-24 bg-green-200 rounded-full opacity-20 blur-xl"></div>
            </div>

            {/* Right Section - Phone with Features */}
            <div className="relative flex items-center justify-center lg:justify-end lg:pl-12 xl:pl-24">
              {/* Phone Mockup */}
              <div className="relative z-10">
                <div className="w-64 h-[500px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl mx-auto lg:mx-0">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                    {/* Phone Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-20"></div>

                    {/* Phone Content - Mockup Invitation */}
                    <div className="w-full h-full bg-gradient-to-b from-pink-50 to-rose-100 p-4 pt-10">
                      <div className="text-center space-y-4">
                        <h2 className="text-2xl font-bold text-rose-900 font-serif">
                          Jessi & Maudy
                        </h2>
                        <p className="text-sm text-rose-700 font-semibold">
                          SEPTEMBER 2024
                        </p>
                        <div className="mt-8 p-4 bg-white/80 rounded-lg">
                          <p className="text-xs text-gray-700 mb-2">
                            KEPADA YTH. BAPAK/IBU/SAUDARA/I
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            Nama Tamu
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Boxes */}
              {/* Top Feature - Website + Domain */}
              <div className="absolute top-8 left-0 lg:left-auto lg:-right-34 bg-white rounded-xl shadow-lg p-4 border border-green-100 max-w-[200px] z-20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-100 rounded-lg">
                    <Globe className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    Website + Domain Usaha
                  </p>
                </div>
              </div>

              {/* Middle Feature - Selling 2/Day */}
              <div className="absolute left-0 lg:left-54 lg:-right-auto top-1/2 transform -translate-y-1/2 bg-white rounded-xl shadow-lg p-4 border border-sky-100 max-w-[220px] z-20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-100 rounded-lg">
                    <ShoppingCart className="w-5 h-5 text-sky-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    Dengan Menjual 2 Undangan/Hari
                  </p>
                </div>
              </div>

              {/* Bottom Feature - Profit Margin */}
              <div className="absolute bottom-0 lg:bottom-8 left-0 lg:left-auto lg:-right-24 bg-white rounded-xl shadow-lg p-4 border border-sky-100 max-w-[240px] z-20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-100 rounded-lg">
                    <Wallet className="w-5 h-5 text-sky-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    Margin Keuntungan Rp6.000.000/Bulan
                  </p>
                </div>
              </div>

              {/* Background Decorative Shapes */}
              <div className="absolute -z-10 -right-8 top-20 w-40 h-40 bg-sky-100 rounded-full opacity-30 blur-3xl"></div>
              <div className="absolute -z-10 right-20 bottom-20 w-32 h-32 bg-sky-200 rounded-full opacity-20 blur-2xl"></div>

              {/* Grid Pattern */}
              <div className="absolute -z-10 right-10 top-40 w-24 h-24 opacity-10">
                <div className="grid grid-cols-3 gap-2">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 bg-gray-600 rounded-full"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Stats Section */}
      <KindProductSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* CTA Section */}
      <CTASection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Profit Estimation Section */}
      <ProfitEstimationSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
}
