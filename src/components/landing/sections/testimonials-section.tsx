import React from "react";

interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Menambah variasi usaha kami yang sebelumnya hanya undangan cetak dan souvenir saja, tapi juga ada undangan web yang banyak dicari orang dan edit nya juga lebih gampang.",
    author: "Magenta Printing",
    location: "Banjarbaru, Kalimantan Selatan",
  },
  {
    quote:
      "Saya sangat beruntung menjadi mitra Ajakan, karna saya bisa mengembangkan jasa undangan yang saya miliki.",
    author: "IBSTORE",
    location: "Seluma, Bengkulu",
  },
  {
    quote:
      "Bermitra dengan Ajakan, jualan web jadi mudah. Nilai plus buat admin support yang ramah siap berbagi kesabaran dengan para customer yang terkadang bawel.",
    author: "Galeri Undangan Purwokerto",
    location: "Kabupaten Banyumas, Jawa Tengah",
  },
  {
    quote:
      "Keren banget undangan-undangan di Ajakan, buatnya juga gampang plus admin yang ramah kalo ada kendala.",
    author: "Hasna Invitation",
    location: "Depok, Jawa Barat",
  },
  {
    quote:
      "Untuk Ajakan, Website nya gampang di akses, admin nya gercep, jadi semua masalah selalu cepet penanganannya. Sukses terus buat Ajakan.",
    author: "Annarakreasi",
    location: "Muaro, Jambi",
  },
  {
    quote:
      "Yang saya suka dari Ajakan... Adminnya fast respon & ramah. Harga sangat terjangkau. Sekarang buat undangan web hanya hitungan menit. Thanks A Millions. Semoga kedepannya semakin bagus dan semakin terdepan.",
    author: "Nauranimasi",
    location: "Aceh Tamiang, Aceh",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Apa Kata Mereka Tentang Wedesignku?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <p className="text-gray-700 mb-4 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
