"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ThemeCard } from "@/data/themes";
import { MessageCircle, ShoppingBag } from "lucide-react";
import Link from "next/link";

interface PreviewModalProps {
  theme: ThemeCard | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PreviewModal({
  theme,
  open,
  onOpenChange,
}: PreviewModalProps) {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  if (!theme) return null;

  const handleWhatsAppOrder = () => {
    const message = `Halo, saya tertarik untuk memesan tema *${theme.name}*

Nama: ${formData.name || "-"}
Email: ${formData.email || "-"}
No. HP: ${formData.phone || "-"}
Pesan: ${formData.message || "Saya ingin memesan tema ini"}

Terima kasih!`;

    const whatsappUrl = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            {theme.name}
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            {theme.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Preview Images */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex justify-center gap-4">
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="w-24 h-48 bg-gray-900 rounded-lg p-1 shadow-lg"
                >
                  <div className="w-full h-full bg-white rounded-md overflow-hidden relative">
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gray-900 rounded-t-md"></div>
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
              ))}
            </div>
          </div>

          {/* Price and Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Harga
              </h3>
              <div className="text-3xl font-bold text-green-600 mb-4">
                {formatPrice(theme.price)}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Fitur
              </h3>
              <ul className="space-y-2">
                {theme.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-gray-700"
                  >
                    <span className="text-green-500 mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Form */}
          {showOrderForm ? (
            <div className="border-t pt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Form Pemesanan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    No. HP <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="081234567890"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pesan/Keterangan
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Masukkan pesan atau keterangan tambahan..."
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleWhatsAppOrder}
                  disabled={!formData.name || !formData.phone}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageCircle className="w-5 h-5" />
                  Pesan via WhatsApp
                </button>
                {theme.shopeeLink && (
                  <Link
                    href={theme.shopeeLink}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Beli di Shopee
                  </Link>
                )}
              </div>

              <button
                onClick={() => setShowOrderForm(false)}
                className="text-gray-600 hover:text-gray-900 text-sm underline"
              >
                Kembali ke preview
              </button>
            </div>
          ) : (
            <div className="border-t pt-6">
              <div className="flex gap-3">
                <button
                  onClick={() => setShowOrderForm(true)}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Pesan Sekarang
                </button>
                {theme.shopeeLink && (
                  <Link
                    href={theme.shopeeLink}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Beli di Shopee
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
