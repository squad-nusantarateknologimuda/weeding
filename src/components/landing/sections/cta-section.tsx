import React from "react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-500 to-green-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Mulai Bisnis Undangan Digital kamu Sekarang!
        </h2>
        <p className="text-lg md:text-xl mb-8 text-green-50 leading-relaxed">
          Bangun usaha undangan digital tanpa ribet dengan website profesional
          siap pakai. Kami menyediakan semua yang kamu butuhkan untuk memulai
          bisnis undangan online yang menguntungkan.
        </p>
        <p className="text-base md:text-lg mb-8 text-green-50 leading-relaxed">
          Dengan bergabung bersama kami, kamu mendapatkan produk digital
          undangan lengkap dengan sistem terintegrasi. Tidak perlu khawatir
          tentang teknis, fokuslah pada pengembangan bisnis kamu!
        </p>
        <p className="text-base md:text-lg mb-8 text-green-50 leading-relaxed">
          Platform kami dirancang khusus untuk memudahkan kamu menjalankan
          bisnis undangan digital baik sebagai usaha utama maupun sampingan.
          Hanya dengan satu kali pembayaran, kamu sudah bisa memiliki website
          undangan profesional untuk satu tahun!
        </p>
        <Link
          href="/mitra"
          className="inline-block bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Gabung Sekarang
        </Link>
      </div>
    </section>
  );
}
