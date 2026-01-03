"use client";

import React, { useState } from "react";
import Image from "next/image";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { submitGuestRSVP } from "@/actions/supbase.action";
import toast from "react-hot-toast";
import { Guest } from "@/types/guest.type";
import { formatName } from "@/lib/utils";

export default function RSVPMoonlightElegance({
  id,
  name,
  guest,
  data,
}: {
  id: string;
  name: string[];
  guest: Guest[];
  data: {
    title_qr: string;
    label_rsvp: string;
    btn_rsvp: string;
    qr_code_image?: string;
  };
}) {
  const [formData, setFormData] = useState({
    nama: formatName(name) || "",
    kehadiran: "hadir" as "hadir" | "tidak_hadir",
    comment: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await submitGuestRSVP(id, formData);
      if (result) {
        toast.success("Terima kasih atas konfirmasi kehadiran Anda!");
        setFormData({
          nama: "",
          kehadiran: "hadir",
          comment: "",
        });
      } else {
        toast.error("Gagal mengirim konfirmasi. Silakan coba lagi.");
      }
    } catch {
      toast.error("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-800 to-slate-900 text-white">
      <div className="max-w-md mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-4">{data.title_qr}</h2>
          {data.qr_code_image && (
            <div className="flex justify-center mb-6">
              <div className="relative w-48 h-48 bg-white p-4 rounded-lg">
                <Image
                  src={data.qr_code_image}
                  alt="QR Code RSVP"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          )}
          <p className="text-center text-white/80 mb-8">{data.label_rsvp}</p>
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.3}>
          <form onSubmit={handleSubmit} className="space-y-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div>
              <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
              <input
                type="text"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                required
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Kehadiran</label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="kehadiran"
                    value="hadir"
                    checked={formData.kehadiran === "hadir"}
                    onChange={() => setFormData({ ...formData, kehadiran: "hadir" })}
                    className="mr-2"
                  />
                  Hadir
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="kehadiran"
                    value="tidak_hadir"
                    checked={formData.kehadiran === "tidak_hadir"}
                    onChange={() => setFormData({ ...formData, kehadiran: "tidak_hadir" })}
                    className="mr-2"
                  />
                  Tidak Hadir
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Ucapan & Doa</label>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                required
                rows={4}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Tuliskan ucapan dan doa Anda..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {loading ? "Mengirim..." : data.btn_rsvp}
            </button>
          </form>
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.4}>
          <div className="mt-8">
            <h3 className="text-2xl font-serif text-center mb-6">Ucapan Tamu</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {guest && guest.length > 0 ? (
                guest.map((g, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                  >
                    <p className="font-semibold text-white mb-1">{g.nama}</p>
                    <p className="text-white/80 text-sm mb-2">{g.comment}</p>
                    <p className="text-white/60 text-xs">
                      {new Date(g.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center text-white/60">Belum ada ucapan.</p>
              )}
            </div>
          </div>
        </AnimatedZoom>
      </div>
    </section>
  );
}

