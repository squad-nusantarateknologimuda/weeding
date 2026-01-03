"use client";

import React, { useState } from "react";
import Link from "next/link";

const profitData = [
  {
    label: "1 Undangan / hari",
    daily: "Rp 100.000",
    monthly: "Rp 3.000.000",
  },
  {
    label: "2 Undangan / hari",
    daily: "Rp 200.000",
    monthly: "Rp 6.000.000",
  },
  {
    label: "4 Undangan / hari",
    daily: "Rp 400.000",
    monthly: "Rp 12.000.000",
  },
];

export default function ProfitEstimationSection() {
  const [selectedIndex, setSelectedIndex] = useState(1);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Estimasi Keuntungan Bisnis Undangan Digital
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Harga paket website undangan digital di pasaran biasanya berkisar
            antara Rp100.000 – Rp300.000, tergantung fitur yang disediakan.
            Namun, di Wedesignku, para mitra kami rata-rata menjual website
            undangan digital dengan harga sekitar Rp100.000 per undangan.
          </p>
        </div>

        <div className="mb-8">
          <p className="text-center text-gray-700 font-semibold mb-6">
            Simulasi Keuntungan: Berikut estimasi penghasilan bulanan jika kamu
            menjual undangan digital dengan margin Rp100.000 per undangan.
          </p>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {profitData.map((item, index) => (
              <button
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedIndex === index
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Selected Profit Display */}
          <div className="bg-gradient-to-br from-green-50 to-sky-50 rounded-2xl p-8 max-w-md mx-auto border-2 border-green-200">
            <div className="text-center space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Profit Harian</p>
                <p className="text-3xl font-bold text-green-600">
                  {profitData[selectedIndex].daily}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Profit Bulanan</p>
                <p className="text-3xl font-bold text-green-600">
                  {profitData[selectedIndex].monthly}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Table for Desktop */}
        <div className="hidden md:block overflow-x-auto mb-8">
          <table className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-md border border-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                  Simulasi
                </th>
                {profitData.map((item, index) => (
                  <th
                    key={index}
                    className="px-6 py-4 text-center text-sm font-semibold text-gray-900"
                  >
                    {item.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-200">
                <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Profit Harian
                </td>
                {profitData.map((item, index) => (
                  <td
                    key={index}
                    className="px-6 py-4 text-center text-sm text-gray-600"
                  >
                    {item.daily}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-gray-200 bg-gray-50">
                <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                  Profit Bulanan
                </td>
                {profitData.map((item, index) => (
                  <td
                    key={index}
                    className="px-6 py-4 text-center text-sm text-gray-600"
                  >
                    {item.monthly}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-center space-y-6">
          <p className="text-gray-700 leading-relaxed">
            Hanya dengan bekerja dari rumah dan tanpa perlu melakukan
            kustomisasi website karena semuanya sudah otomatis, kamu bisa
            mendapatkan penghasilan hingga jutaan rupiah per bulan.
          </p>
          <p className="text-lg font-semibold text-gray-900">
            Masih ragu? Coba TRIAL GRATIS dulu aja selama 3 hari. Daftar
            sekarang dan mulai bisnismu!
          </p>
          <Link
            href="/mitra"
            className="inline-block bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Gabung Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
