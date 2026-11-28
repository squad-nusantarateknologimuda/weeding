import React from "react";

interface StatItem {
  number: string;
  label: string;
}

const stats: StatItem[] = [
  {
    number: "434.011",
    label: "Tamu yang diundang melalui sistem guest book, blast Whatsapp & RSVP kami",
  },
  {
    number: "63.474",
    label: "Orderan yang telah dibuat menjadi bukti bahwa partner kami puas atas layanan yang kami berikan",
  },
  {
    number: "452",
    label: "Partner percaya untuk berkolaborasi dengan kami, saling support dan meraih keuntungan bersama",
  },
  {
    number: "109",
    label: "Koleksi tema yang menawan, menciptakan suasana unik, dan memukau dalam sebuah undangan digital",
  },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center space-y-2 p-6 rounded-xl hover:bg-sky-50 transition-colors"
            >
              <div className="text-4xl md:text-5xl font-bold text-green-600">
                {stat.number}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
