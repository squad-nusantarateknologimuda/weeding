import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProductCard {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  comingSoon?: boolean; // Tambahkan flag optional comingSoon
}

const products: ProductCard[] = [
  {
    title: "Undangan Website",
    description:
      "Cara termudah membuat undangan digital website dengan desain yang dapat di customisasi.",
    href: "/product/productinvitation",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Undangan Website",
  },
  {
    title: "Undangan Video 3D",
    description:
      "Dengan undangan video 3D ini dijamin tamu undangan terpesona dan hadir ke acara kamu.",
    href: "/product/undangan-3d",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Undangan Video 3D",
    comingSoon: true,
  },
  {
    title: "Undangan Cetak",
    description:
      "Kualitas premium, harga terjangkau. Dengan desain yang bisa di custom sesuai keinginan.",
    href: "/product/undangan-cetak",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Undangan Cetak",
    comingSoon: true,
  },
  {
    title: "Check-In System",
    description:
      "Kelola daftar tamu secara digital dengan fitur RSVP yang dilengkapi QR Code check-in system.",
    href: "/product/check-in",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Check-In System",
    comingSoon: true,
  },
  {
    title: "Affiliate & Reseller",
    description:
      "Dapatkan income dengan menjadi partner kami. Mulai dengan tanpa modal dan komisi 30%.",
    href: "/mitra",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Affiliate & Reseller",
    comingSoon: true,
  },
  {
    title: "Video Ucapan 3D",
    description:
      "Jasa bikin video ucapan ulang tahun dan hari-hari besar, seperti idul fitri, natal, 17 agustus, dll.",
    href: "/product/undangan-video",
    image: "/assets/images/logo/wedesign.png",
    imageAlt: "Video Ucapan 3D",
    comingSoon: true,
  },
];

export default function KindProductSection() {
  return (
    <section className="bg-white border-t border-b border-gray-200 -mt-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Section - Title */}
          <div className="lg:col-span-3 px-4 md:px-6 lg:px-8 py-8 lg:py-12 flex items-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <span className="font-normal">Semua yang Kamu butuhkan</span>{" "}
              untuk wujudkan Momen impian
            </h2>
          </div>

          {/* Right Section - Product Grid */}
          <div className="lg:col-span-9 border-l border-gray-200">
            <div className="grid grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <ProductCardComponent
                  key={index}
                  product={product}
                  index={index}
                  total={products.length}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Ganti nama ke ProductCardComponent untuk menghindari bentrok dengan tipe data ProductCard
function ProductCardComponent({
  product,
  index,
  total,
}: {
  product: ProductCard;
  index: number;
  total: number;
}) {
  // * Determine border classes based on position
  const isFirstRow = index < 3;
  const isLastRow = index >= total - 3;
  const isLeftColumn = index % 3 === 0;
  const isRightColumn = (index + 1) % 3 === 0;

  // * Border logic untuk grid 3x2
  const borderClasses = [
    isFirstRow ? "border-t" : "",
    isLeftColumn ? "border-l-0 lg:border-l" : "border-l",
    isRightColumn && !isLastRow ? "border-r-0 lg:border-r" : "",
    isLastRow ? "border-b" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Jika comingSoon, disable Link dan overlay label
  const cardContent = (
    <div
      className={`group p-4 md:p-6 lg:p-8 border-t border-l border-gray-200 hover:bg-gray-50 transition-colors duration-200 flex flex-col h-full relative ${borderClasses} ${
        product.comingSoon ? "opacity-70 pointer-events-none" : ""
      }`}
    >
      {/* Stack title and "Coming Soon" horizontally in a flex row */}
      <div className="flex items-start gap-2 mb-3 min-h-[2.5rem]">
        <h3 className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-2 group-hover:text-green-600 transition-colors break-words">
          {product.title}
          {!product.comingSoon && (
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </h3>
        {product.comingSoon && (
          <span className="bg-yellow-100 text-yellow-900 px-1 py-1 rounded-full text-[10px] font-semibold z-10 shadow border border-yellow-200 min-w-fit ml-auto">
            Coming Soon
          </span>
        )}
      </div>
      <p className="text-sm md:text-base text-gray-600 mb-4 flex-grow">
        {product.description}
      </p>
      <div className="mt-auto">
        <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
          {/* Placeholder untuk gambar produk */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-gradient-to-br from-pink-50 to-rose-100 flex items-center justify-center">
              {/* Mockup smartphone untuk produk digital */}
              {product.title.includes("Website") ||
              product.title.includes("Video") ||
              product.title.includes("Check-In") ||
              product.title.includes("Ucapan") ? (
                <div className="w-24 h-40 bg-gray-900 rounded-lg p-1 shadow-lg">
                  <div className="w-full h-full bg-white rounded-md overflow-hidden relative">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-gray-900 rounded-b-sm"></div>
                    <div className="w-full h-full bg-gradient-to-b from-pink-50 to-rose-100 pt-2">
                      <div className="px-2 pb-2 space-y-2">
                        <div className="text-center">
                          <div className="w-8 h-8 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full mx-auto mb-2"></div>
                          <div className="h-2 bg-gray-400 rounded w-full mb-1"></div>
                          <div className="h-1.5 bg-gray-300 rounded w-3/4 mx-auto"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : product.title.includes("Cetak") ? (
                <div className="w-full h-full flex items-center justify-center p-4">
                  <div className="bg-white rounded-lg shadow-md p-4 w-32 h-40 flex flex-col items-center justify-center border-2 border-gray-200">
                    <div className="text-xs font-bold text-gray-700 mb-2">
                      Billie & Dave
                    </div>
                    <div className="w-full h-0.5 bg-gray-200 mb-2"></div>
                    <div className="text-[10px] text-gray-500 text-center">
                      Wedding Invitation
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold text-2xl">W</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return product.comingSoon ? (
    <div>{cardContent}</div>
  ) : (
    <Link href={product.href}>{cardContent}</Link>
  );
}
