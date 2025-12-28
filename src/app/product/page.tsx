"use client";

import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FloatingWhatsApp from "@/components/ui/floating-whatsapp";
import Link from "next/link";
import { MessageCircle, Check, Star } from "lucide-react";

export default function ProductPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-16 bg-gradient-to-b from-sky-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span>4,9 Stars from 500+ Google Review</span>
              </div>
              <p className="text-lg text-gray-600 mb-4">
                Platform Undangan Digital Terlengkap dan Termudah di Indonesia
                🇮🇩
              </p>
            </div>

            <div className="text-center max-w-4xl mx-auto mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Undangan Yang Bisa Kamu Kirim Sebanyak-Banyaknya dengan Biaya
                Seadanya
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Bebas pilih 500 lebih tema undangan online. Kamu bisa buat dan
                kirim undangan digital hanya dengan tiga langkah sederhana.{" "}
                <strong>
                  1. Pilih Tema, 2. Edit Data Undangan, 3. Kirim Tanpa Batas.
                </strong>
              </p>

              {/* Promo Banner */}
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl p-6 mb-8 shadow-xl">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <span className="text-sm line-through opacity-75">
                    Harga Normal Rp 199,000
                  </span>
                  <span className="text-sm">menjadi Rp 174,000</span>
                </div>
                <div className="text-3xl font-bold mb-4">
                  Potong Lagi Rp 174,000 jadi cuma{" "}
                  <span className="text-yellow-300">Rp 156,600</span>
                </div>
                <Link
                  href="#pricing"
                  className="inline-block bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Pesan Undangan Sekarang!
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Fitur Lengkap Bisa Disesuaikan Dengan Kebutuhan
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Lengkapi website undangan digitalmu dengan beragam fitur yang
                dapat disesuaikan dengan seleramu. Mulai dari aktif selamanya
                hingga custom domain bisa di Wedesignku.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Theme Categories Section */}
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Undangan Online Untuk Segala Jenis Acara di Wedesignku
              </h2>
              <p className="text-lg text-gray-600">
                Tersedia 500 Lebih Tema Undangan. Cukup upgrade 1 kali, bisa
                buat undangan ber kali-kali untuk acara Pernikahan dengan
                beragam koleksi tema terbaik yang dapat kamu gunakan.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-6 py-2.5 bg-white border border-gray-200 rounded-full font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/produk"
                className="inline-block bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-colors shadow-lg"
              >
                Lihat Semua Tema
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Special Price Today Only!
              </h2>
              <p className="text-lg text-gray-600">
                Acara kamu masih lama? Tenang, kami menyediakan paket Prioritas.
                Jadi kamu bisa melakukan persiapan dari sekarang karena undangan
                kamu dapat diakses selama 1 tahun.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pricingPlans.map((plan, index) => (
                <PricingCard key={index} plan={plan} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        {/* <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md border border-gray-200"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

        {/* CTA Section */}
        {/* <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            KONSULTASI GRATIS
          </h2>
          <p className="text-lg mb-8 text-green-50">
            Hubungi tim support Wedesignku via WhatsApp dengan menekan tombol di
            bawah ini!
          </p>
          <Link
            href="https://wa.me/6281234567890"
            target="_blank"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Hubungi Admin Via WhatsApp
          </Link>
        </div>
      </section> */}
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
}

const features = [
  {
    title: "Unlimited Tamu Undangan",
    description:
      "Bebas Input Nama Tamu Sebanyak-Banyaknya. Undangan tamu lebih sopan dengan undangan yang dibuat personal.",
  },
  {
    title: "WhatsApp Broadcast",
    description:
      "Kirim Undangan ke Semua Tamu dengan Lebih Praktis. Dengan fitur WhatsApp Broadcast, Wedesignku membantu kamu mengirim undangan digital ke seluruh daftar tamu secara bersamaan hanya dalam satu klik.",
  },
  {
    title: "Form Ucapan & RSVP",
    description:
      "Dilengkapi Form Ucapan & RSVP Yang Fleksibel. Dapatkan data yang diperlukan untuk kesuksesan acara Kamu.",
  },
  {
    title: "QR Code Check-In",
    description:
      "Check-In Tamu Lebih Canggih Dengan QR Code. Buat undangan digital yang exclusive untuk masing-masing tamu.",
  },
  {
    title: "Custom Desain",
    description:
      "Kamu Punya Desain Sendiri? Tenang, kami bisa membuatkan undangan dengan desain custom khusus untuk kamu.",
  },
  {
    title: "Custom Domain",
    description:
      "Bisa Custom Domain Atas Nama Pribadi atau Brand. Tampil unik dan exclusive beda dari yang lain.",
  },
];

const categories = [
  "Wedding",
  "Aqiqah & Tasmiyah",
  "Syukuran & Islami",
  "Kids & Birthday",
  "Party & Dinner",
  "Umum & Seminar",
  "School & Graduation",
  "Christmas & New Year",
  "Tasyakuran Khitan",
];

interface PricingPlan {
  name: string;
  originalPrice: number;
  discountPrice: number;
  discountPercent?: number;
  duration: string;
  features: string[];
  excludedFeatures?: string[];
  note?: string;
  highlight?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    originalPrice: 75000,
    discountPrice: 75000,
    duration: "1 Minggu",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
    ],
    excludedFeatures: [
      "Bonus export jadi video",
      "Bonus export jadi pdf",
      "Gratis jasa admin",
      "Gratis custom tema",
      "Custom domain",
      "Tanpa watermark",
    ],
    note: "Bikin undangan sendiri",
  },
  {
    name: "Premium",
    originalPrice: 170000,
    discountPrice: 85000,
    discountPercent: 50,
    duration: "3 Minggu",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
      "Bonus export jadi video",
      "Bonus export jadi pdf",
    ],
    excludedFeatures: [
      "Gratis jasa admin",
      "Gratis custom tema",
      "Custom domain",
      "Tanpa watermark",
    ],
    note: "Bikin undangan sendiri",
    highlight: true,
  },
  {
    name: "Prioritas",
    originalPrice: 199000,
    discountPrice: 149000,
    discountPercent: 25,
    duration: "3 bulan",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
      "Bonus export jadi video",
      "Bonus export jadi pdf",
      "Gratis jasa admin",
    ],
    excludedFeatures: [
      "Gratis custom tema",
      "Custom domain*",
      "Tanpa watermark",
    ],
    note: "Bisa custom domain harga terpisah",
  },
  {
    name: "Signature",
    originalPrice: 249000,
    discountPrice: 199000,
    discountPercent: 20,
    duration: "6 bulan",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
      "Bonus export jadi video",
      "Bonus export jadi pdf",
      "Gratis jasa admin",
      "Bonus undangan gambar",
    ],
    excludedFeatures: ["Gratis custom tema", "Tanpa watermark"],
    note: "Bisa custom domain harga terpisah",
  },
  {
    name: "Custom Desain",
    originalPrice: 700000,
    discountPrice: 599000,
    discountPercent: 14,
    duration: "1 tahun",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
      "Bonus export jadi video",
      "Bonus export jadi pdf",
      "Gratis jasa admin",
      "Gratis custom tema",
      "Gratis domain .my.id*",
    ],
    excludedFeatures: ["Tanpa watermark"],
    note: "Domain berlaku 1 tahun",
  },
  {
    name: "Corporate",
    originalPrice: 1200000,
    discountPrice: 850000,
    discountPercent: 29,
    duration: "1 tahun",
    features: [
      "Bebas input nama tamu",
      "Akses semua fitur premium",
      "Akses semua tema premium",
      "Check-In system",
      "Buku tamu digital",
      "Bonus export jadi video",
      "Bonus export jadi pdf",
      "Gratis jasa admin",
      "Gratis custom tema",
      "Gratis domain .com*",
    ],
    excludedFeatures: ["Tanpa watermark"],
    note: "Domain berlaku 1 tahun",
  },
];

function PricingCard({ plan }: { plan: PricingPlan }) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-lg border-2 p-6 ${
        plan.highlight
          ? "border-green-500 transform scale-105 relative"
          : "border-gray-200"
      }`}
    >
      {plan.highlight && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Paling Populer
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
        <div className="flex items-center justify-center gap-2 mb-2">
          {plan.originalPrice !== plan.discountPrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(plan.originalPrice)}
            </span>
          )}
          {plan.discountPercent && (
            <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded">
              DISKON {plan.discountPercent}%
            </span>
          )}
        </div>
        <div className="text-3xl font-bold text-green-600 mb-2">
          {formatPrice(plan.discountPrice)}
        </div>
        <p className="text-sm text-gray-600">Masa Aktif {plan.duration}</p>
      </div>

      <ul className="space-y-3 mb-6">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">{feature}</span>
          </li>
        ))}
        {plan.excludedFeatures?.map((feature, index) => (
          <li key={`excluded-${index}`} className="flex items-start gap-2">
            <span className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0">
              ×
            </span>
            <span className="text-sm text-gray-400 line-through">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {plan.note && (
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <p className="text-xs text-gray-600 italic">Note: {plan.note}</p>
        </div>
      )}

      <Link
        href="https://wa.me/6281234567890"
        target="_blank"
        className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
          plan.highlight
            ? "bg-green-500 text-white hover:bg-green-600 shadow-lg"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
        }`}
      >
        Selanjutnya
      </Link>
    </div>
  );
}

const faqs = [
  {
    question: "Apakah membuat undangan digital gratis?",
    answer:
      "Undangan website Wedesignku gratis selama masa uji coba (free trial) 12 jam setelah itu kamu dapat memilih paket yang tersedia.",
  },
  {
    question: "Apakah ada batas kirim undangan?",
    answer:
      "Tidak ada batas untuk kirim undangan digital website dari Wedesignku. Cukup satu undangan untuk banyak tamu.",
  },
  {
    question: "Apakah bisa kirim undangan sekaligus?",
    answer:
      "Bisa. Kamu dapat mengirim undangan digital ke banyak tamu sekaligus dalam satu waktu. Cukup satu undangan, lalu bagikan secara massal melalui WhatsApp atau media lainnya tanpa perlu kirim satu per satu.",
  },
  {
    question: "Berapa undangan yang bisa dibuat?",
    answer:
      "Jika kamu sudah membeli atau upgrade paket di Wedesignku kamu dapat membuat undangan sesuai dengan credit point yang kamu miliki. 1 undangan membutuhkan 20 credit point.",
  },
  {
    question: "Berapa lama proses pembuatannya?",
    answer:
      "Untuk membuat undangan online di Wedesignku membutuhkan waktu sekitar 10 menit dan bisa langsung mengirim.",
  },
  {
    question: "Apa yang dimaksud dengan masa aktif?",
    answer:
      "Masa aktif pada undangan adalah masa undangan online dapat diakses. Jika masa aktif berakhir maka undangan tidak dapat diakses",
  },
  {
    question: "Apakah tema bisa di custom?",
    answer:
      "Tentu saja kamu bisa custom desain website undangan online di Wedesignku dengan menambah Add On custom tema.",
  },
  {
    question: "Apakah ada program reseller?",
    answer:
      "Ada! kami menawarkan paket lengkap usaha undangan digital website sudah termasuk: custom domain, custom branding, sales page dan lain-lain kamu bisa hubungi admin untuk info lebih lengkap.",
  },
];
