import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "Paket Starter",
    price: "49.000",
    period: "Bulan",
    features: [
      "Bebas kirim undangan ke banyak tamu",
      "100+ Template website undangan digital sudah terintegrasi di website",
      "50+ Template video & undangan 3D sudah terintegrasi di website",
      "Upload produk custom pada website jika kamu memiliki produk sendiri",
      "Fitur blog untuk website + auto generate blog menggunakan AI",
      "Sistem pembayaran website sudah otomatis menggunakan E-Money & Virtual Account",
      "Bisa mengatur genre musik pada website",
      "Mendapat update template baru setiap bulan",
      "Biaya server, hosting dan domain aktif selama 1 tahun",
      "Menggunakan domain .com sendiri (Contoh: namausaha.com)",
      "Layanan prioritas support kendala website 24/7",
    ],
  },
  {
    name: "Paket Standard",
    price: "10.000",
    period: "3 Hari",
    features: [
      "Bebas pilih tema undangan",
      "100+ Template website undangan digital sudah terintegrasi di website",
      "Upload foto & video untuk undangan",
      "Sistem pembayaran website sudah otomatis menggunakan E-Money & Virtual Account",
      "Mendapat update template baru setiap bulan",
      "Biaya server, hosting dan domain aktif selama 1 tahun",
      "Menggunakan domain .com sendiri (Contoh: namausaha.com)",
      "Layanan prioritas support whatsapp",
    ],
    highlighted: true,
  },
  {
    name: "Paket Elite",
    price: "239.000",
    period: "1 Bulan",
    features: [
      "Bebas custom logo dan harga paket undangan pada website",
      "100+ Template website undangan digital sudah terintegrasi di website",
      "50+ Template video & undangan 3D sudah terintegrasi di website",
      "Upload produk custom pada website jika kamu memiliki produk sendiri",
      "Fitur blog untuk website + auto generate blog menggunakan AI",
      "Sistem pembayaran website sudah otomatis menggunakan E-Money & Virtual Account",
      "Bisa mengatur genre musik pada website",
      "Mendapat update template baru setiap bulan",
      "Biaya server, hosting dan domain aktif selama 1 tahun",
      "Menggunakan domain .com sendiri (Contoh: namausaha.com)",
      "Layanan prioritas support kendala website 24/7",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pilihan Paket Usaha
          </h2>
          <p className="text-lg text-gray-600">
            Pilih paket yang sesuai untuk memulai atau mengembangkan bisnis
            undangan digital kamu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg border-2 p-8 ${
                plan.highlighted
                  ? "border-green-500 transform scale-105 relative"
                  : "border-gray-200"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Paling Populer
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">
                    IDR {plan.price}
                  </span>
                  <span className="text-gray-600 ml-2">/ {plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/mitra"
                className={`block w-full text-center py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-green-500 text-white hover:bg-green-600 shadow-lg"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                Pilih Paket
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
