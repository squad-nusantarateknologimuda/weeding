"use client";

import { Field, Form, Formik } from "formik";
import { CheckCircle2, MessageSquareHeart, Send, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";

import { submitGuestRSVP } from "@/actions/supbase.action";
import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { guestSchema } from "@/lib/schemas/guest.schema";
import { formatDate, formatName } from "@/lib/utils";
import { Guest } from "@/types/guest.type";

import { BotanicalDivider } from "./ornaments-botanical-blue";

interface WishesBotanicalBlueProps {
  id: string;
  pengantin?: string;
  tamu: string[];
  guest: Guest[];
}

/**
 * Interactive Wedding Wishes & RSVP form backed by Supabase with scrollable greeting cards.
 */
export default function WishesBotanicalBlue({
  id,
  pengantin = "Fauzan & Siti",
  tamu,
  guest,
}: WishesBotanicalBlueProps) {
  const [guestList, setGuestList] = useState<Guest[]>(guest || []);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    setGuestList(guest || []);
  }, [guest]);

  const initialValues = {
    nama: formatName(tamu),
    kehadiran: "hadir",
    comment: "",
  };

  const hadirCount = guestList.filter((item) => item.kehadiran === "hadir").length;
  const tidakHadirCount = guestList.filter(
    (item) => item.kehadiran === "tidak_hadir"
  ).length;

  const handleSubmit = async (
    values: typeof initialValues,
    { resetForm }: { resetForm: () => void }
  ) => {
    startTransition(async () => {
      const result = await submitGuestRSVP(id, values);

      if (result) {
        const optimisticGuest: Guest = {
          id: Date.now(),
          created_at: new Date().toISOString(),
          nama: values.nama,
          kehadiran: values.kehadiran as Guest["kehadiran"],
          comment: values.comment,
          customer: id,
        };
        setGuestList((prev) => [optimisticGuest, ...prev]);
        toast.success("Ucapan & doa restu berhasil terkirim");
        resetForm();
        router.refresh();
      } else {
        toast.error("Gagal mengirim ucapan. Silakan coba lagi.");
      }
    });
  };

  return (
    <section
      id="wishes"
      className="px-6 py-12"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.ivory }}
    >
      <div className="mb-6 text-center">
        <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.24em] text-[#596C60]">
          Doa &amp; Konfirmasi Kehadiran
        </p>
        <h2 className="mt-1 font-newsreader text-3xl font-medium text-[#0D3663]">
          Wedding Wishes
        </h2>
        <p className="mt-2 font-sans-pro text-xs leading-relaxed text-[#5B615D]">
          Kirimkan doa dan ucapan terbaik untuk langkah baru {pengantin}.
        </p>
        <BotanicalDivider />
      </div>

      {/* Attendance Summary Pills */}
      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#596C60]/25 bg-[#F4EDE1] px-4 py-2.5 text-center">
          <span className="font-newsreader text-xl font-semibold text-[#596C60]">
            {hadirCount}
          </span>
          <p className="font-sans-pro text-[11px] text-[#5B615D]">Konfirmasi Hadir</p>
        </div>
        <div className="rounded-xl border border-[#8B6F56]/25 bg-[#F4EDE1] px-4 py-2.5 text-center">
          <span className="font-newsreader text-xl font-semibold text-[#8B6F56]">
            {tidakHadirCount}
          </span>
          <p className="font-sans-pro text-[11px] text-[#5B615D]">Berhalangan</p>
        </div>
      </div>

      {/* Wishes Submission Form */}
      <div className="rounded-2xl border border-[#8B6F56]/25 bg-[#F4EDE1] p-5 shadow-xs">
        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={guestSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values }) => (
            <Form className="space-y-3.5 text-left">
              <div>
                <label
                  htmlFor="botanical-nama"
                  className="mb-1 block font-sans-pro text-xs font-medium text-[#45554C]"
                >
                  Nama Tamu
                </label>
                <Field
                  id="botanical-nama"
                  type="text"
                  name="nama"
                  placeholder="Nama lengkap Anda"
                  className="w-full rounded-xl border border-[#8B6F56]/30 bg-[#FAF6EE] px-3.5 py-2.5 font-sans-pro text-sm text-[#242A27] outline-none transition-colors focus:border-[#0D3663] focus:bg-white"
                />
                {errors.nama && touched.nama && (
                  <p className="mt-1 font-sans-pro text-xs text-red-600">{errors.nama}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="botanical-kehadiran"
                  className="mb-1 block font-sans-pro text-xs font-medium text-[#45554C]"
                >
                  Konfirmasi Kehadiran
                </label>
                <Field
                  id="botanical-kehadiran"
                  as="select"
                  name="kehadiran"
                  className="w-full rounded-xl border border-[#8B6F56]/30 bg-[#FAF6EE] px-3.5 py-2.5 font-sans-pro text-sm text-[#242A27] outline-none transition-colors focus:border-[#0D3663] focus:bg-white"
                >
                  <option value="hadir">InsyaAllah Hadir</option>
                  <option value="tidak_hadir">Mohon Maaf Berhalangan</option>
                </Field>
                {errors.kehadiran && touched.kehadiran && (
                  <p className="mt-1 font-sans-pro text-xs text-red-600">
                    {errors.kehadiran}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="botanical-comment"
                    className="font-sans-pro text-xs font-medium text-[#45554C]"
                  >
                    Ucapan &amp; Doa
                  </label>
                  <span className="font-sans-pro text-[11px] text-[#5B615D]">
                    {values.comment.length}/200
                  </span>
                </div>
                <Field
                  id="botanical-comment"
                  as="textarea"
                  rows={3}
                  name="comment"
                  placeholder="Tuliskan doa dan ucapan hangat Anda (min. 10 karakter)..."
                  className="w-full resize-none rounded-xl border border-[#8B6F56]/30 bg-[#FAF6EE] px-3.5 py-2.5 font-sans-pro text-sm text-[#242A27] outline-none transition-colors focus:border-[#0D3663] focus:bg-white"
                />
                {errors.comment && touched.comment && (
                  <p className="mt-1 font-sans-pro text-xs text-red-600">
                    {errors.comment}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 font-sans-pro text-xs font-semibold uppercase tracking-wider text-[#FAF6EE] shadow-sm transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                style={{ backgroundColor: COLORS_BOTANICAL_BLUE.botanicalBlue }}
              >
                <Send className="h-3.5 w-3.5" />
                <span>{isPending ? "Mengirim Ucapan..." : "Kirim Ucapan"}</span>
              </button>
            </Form>
          )}
        </Formik>
      </div>

      {/* Scrollable Wishes Wall */}
      <div className="mt-6 max-h-[340px] space-y-3 overflow-y-auto pr-1">
        {guestList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#8B6F56]/35 bg-[#F4EDE1]/60 px-4 py-7 text-center">
            <MessageSquareHeart className="mx-auto mb-2 h-6 w-6 text-[#596C60]/70" />
            <p className="font-sans-pro text-xs text-[#5B615D]">
              Belum ada ucapan tertulis. Jadilah yang pertama mengirimkan doa restu.
            </p>
          </div>
        ) : (
          guestList.map((item) => {
            const isAttending = item.kehadiran === "hadir";
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[#8B6F56]/20 bg-white/85 px-4 py-3.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-newsreader text-sm font-semibold text-[#0D3663]">
                      {item.nama}
                    </h4>
                    <p className="font-sans-pro text-[10px] text-[#5B615D]">
                      {item.created_at ? formatDate(item.created_at) : "Baru saja"}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-sans-pro text-[10px] font-medium ${
                      isAttending
                        ? "bg-[#DDE5DD] text-[#45554C]"
                        : "bg-[#E9DFCE] text-[#8B6F56]"
                    }`}
                  >
                    {isAttending ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <XCircle className="h-3 w-3" />
                    )}
                    <span>{isAttending ? "Hadir" : "Berhalangan"}</span>
                  </span>
                </div>
                <p className="mt-2 font-sans-pro text-xs leading-relaxed text-[#242A27]">
                  {item.comment}
                </p>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
