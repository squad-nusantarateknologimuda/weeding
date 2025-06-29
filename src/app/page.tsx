import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-rose-100 to-rose-200 p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Digital Wedding Invitation
        </h1>

        <p className="text-lg text-gray-600">
          Buat undangan pernikahan digitalmu dengan desain yang elegan dan
          menarik
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            href="/templates"
            className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
          >
            Lihat Shopee
          </Link>

          <Link
            href="https://app.botnotify.com/Wn5AnqYlOv"
            target="_blank"
            className="bg-white text-rose-500 px-8 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors"
          >
            Hubungi Kami
          </Link>
        </div>

        <div className="pt-12">
          <Image
            src="/assets/images/logo/wedesign.png"
            alt="Wedesign Logo"
            width={120}
            height={120}
            className="mx-auto"
            priority
          />
        </div>
      </div>
    </main>
  );
}
