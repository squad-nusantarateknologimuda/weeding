"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Bagaimana cara bergabung menjadi partner?",
    answer:
      "Untuk bergabung menjadi partner, kamu cukup klik tombol 'Bergabung' atau 'Pilih Paket' di halaman ini. Setelah itu, pilih paket yang sesuai kebutuhan kamu dan lakukan pembayaran. Setelah pembayaran dikonfirmasi, tim kami akan menghubungi kamu untuk proses setup website.",
  },
  {
    question: "Apakah website saya memiliki masa aktif?",
    answer:
      "Ya, website memiliki masa aktif sesuai dengan paket yang kamu pilih. Saat ini kami hanya menyediakan masa aktif 1 minggu.",
  },
  {
    question:
      "Apakah hanya website undangan digital saja? Bagaimana dengan video undangan?",
    answer:
      "Kami menyediakan berbagai jenis produk undangan digital, termasuk website undangan digital dan video undangan 3D. Semua template sudah terintegrasi di website kamu dan siap digunakan.",
  },
  {
    question: "Apakah ada biaya untuk setiap kali pembuatan undangan nantinya?",
    answer: "Satu Undangan hanya Rp 10.000",
  },
  {
    question: "Jika mengalami kendala, kemana harus bertanya?",
    answer:
      "Kami menyediakan layanan support <u>09.00 - 17.00 WIB</u> yang dapat diakses melalui dashboard product, email, atau WhatsApp.",
  },
  {
    question: "Ada berapa jenis paket undangan digital yang tersedia?",
    answer:
      "Kami menyediakan lebih dari 100 template website undangan digital dan akan mengembangkan product lainnya",
  },
  {
    question: "Apakah Wedesignku menjamin keberhasilan saya?",
    answer:
      "Kami menyediakan platform dan tools yang lengkap untuk membantu kamu sukses dalam bisnis undangan digital. Namun, keberhasilan bisnis juga bergantung pada usaha dan strategi pemasaran kamu. Kami akan terus mendukung dan memberikan update fitur terbaru untuk membantu kesuksesan mitra kami.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="text-lg text-gray-600">
            Pertanyaan yang sering ditanyakan seputar Wedesignku
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
