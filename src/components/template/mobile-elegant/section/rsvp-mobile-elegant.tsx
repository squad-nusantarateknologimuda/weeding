"use client";

// ** Import React
import React, { useState } from "react";

// ** Components
import AnimatedZoom from "@/components/animation/animated-zoom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitGuestRSVP } from "@/actions/supbase.action";
import toast from "react-hot-toast";
import { Guest } from "@/types/guest.type";
import { formatName } from "@/lib/utils";

export default function RSVPMobileElegant({
  id,
  name,
  guest,
}: {
  id: string;
  name: string[];
  guest: Guest[];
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
    } catch (error) {
      toast.error("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-sm mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-serif text-gray-800">
              Konfirmasi Kehadiran
            </h2>
            <div className="w-16 h-px bg-rose-300 mx-auto"></div>
            <p className="text-gray-600 text-sm">
              Kehadiran Anda sangat berarti bagi kami
            </p>
          </div>
        </AnimatedZoom>

        <AnimatedZoom type="zoomIn" delay={0.3}>
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 shadow-lg border border-rose-100 space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="nama">Nama</Label>
              <Input
                id="nama"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                required
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div className="space-y-2">
              <Label>Kehadiran</Label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, kehadiran: "hadir" })
                  }
                  className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                    formData.kehadiran === "hadir"
                      ? "bg-rose-400 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Hadir
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, kehadiran: "tidak_hadir" })
                  }
                  className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                    formData.kehadiran === "tidak_hadir"
                      ? "bg-gray-400 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  Tidak Hadir
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment">Ucapan</Label>
              <Textarea
                id="comment"
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                rows={4}
                placeholder="Tuliskan ucapan untuk mempelai..."
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white"
            >
              {loading ? "Mengirim..." : "Kirim Konfirmasi"}
            </Button>
          </form>
        </AnimatedZoom>

        {/* Guest Messages */}
        {guest.length > 0 && (
          <AnimatedZoom type="zoomIn" delay={0.4}>
            <div className="space-y-4">
              <h3 className="text-xl font-serif text-center text-gray-800">
                Ucapan dari Tamu
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {guest.map((g, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-md border border-rose-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-800">{g.nama}</p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          g.kehadiran === "hadir"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {g.kehadiran === "hadir" ? "Hadir" : "Tidak Hadir"}
                      </span>
                    </div>
                    {g.comment && (
                      <p className="text-sm text-gray-600">{g.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedZoom>
        )}
      </div>
    </section>
  );
}

