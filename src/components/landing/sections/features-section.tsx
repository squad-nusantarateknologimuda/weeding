import React from "react";
import {
  Globe,
  Layout,
  DollarSign,
  ShoppingCart,
  CreditCard,
  RefreshCw,
  Server,
  Wrench,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Landing page website + full custom konten + blog",
  },
  {
    icon: Layout,
    title: "Puluhan template website undangan digital siap pakai",
  },
  {
    icon: DollarSign,
    title: "Harga jual paket undangan digital bisa kamu tentukan sendiri",
  },
  {
    icon: ShoppingCart,
    title: "Customer nantinya bisa langsung order lewat website milik kamu sendiri",
  },
  {
    icon: CreditCard,
    title: "Pembayaran untuk customer sudah otomatis menggunakan payment gateway",
  },
  {
    icon: RefreshCw,
    title: "Template undangan akan selalu update setiap bulan",
  },
  {
    icon: Server,
    title: "Server, hosting dan domain sudah kami uruskan untuk kamu",
  },
  {
    icon: Wrench,
    title: "Maintenance website hingga update fitur kami siapkan untuk kamu",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Apa Yang Akan Kamu Dapat Jika Bergabung?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 leading-relaxed">
                  {feature.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
