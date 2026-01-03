import React from "react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-green-500 to-green-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 
          className="font-bold mb-4"
          style={{
            fontSize: 'clamp(1.5rem, 4vw + 0.5rem, 2.25rem)',
          }}
        >
          Mulai Bisnis Undangan Digital kamu Sekarang!
        </h2>
        <p 
          className="mb-6 sm:mb-8 text-green-50 leading-relaxed"
          style={{
            fontSize: 'clamp(0.875rem, 1.5vw + 0.25rem, 1.25rem)',
          }}
        >
          Bangun usaha undangan digital tanpa ribet dengan website profesional
          siap pakai. Kami menyediakan semua yang kamu butuhkan untuk memulai
          bisnis undangan online yang menguntungkan.
        </p>
        <p 
          className="mb-6 sm:mb-8 text-green-50 leading-relaxed"
          style={{
            fontSize: 'clamp(0.875rem, 1.5vw + 0.25rem, 1.125rem)',
          }}
        >
          Dengan bergabung bersama kami, kamu mendapatkan produk digital
          undangan lengkap dengan sistem terintegrasi. Tidak perlu khawatir
          tentang teknis, fokuslah pada pengembangan bisnis kamu!
        </p>
        <p 
          className="mb-6 sm:mb-8 text-green-50 leading-relaxed"
          style={{
            fontSize: 'clamp(0.875rem, 1.5vw + 0.25rem, 1.125rem)',
          }}
        >
          Platform kami dirancang khusus untuk memudahkan kamu menjalankan
          bisnis undangan digital baik sebagai usaha utama maupun sampingan.
          Hanya dengan satu kali pembayaran, kamu sudah bisa memiliki website
          undangan profesional untuk satu tahun!
        </p>
        <Link
          href="/mitra"
          className="inline-block bg-white text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl"
          style={{
            fontSize: 'clamp(0.875rem, 1.2vw + 0.25rem, 1rem)',
          }}
        >
          Gabung Sekarang
        </Link>
      </div>
    </section>
  );
}
