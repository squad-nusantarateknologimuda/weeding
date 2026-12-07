"use client";

import { Field, Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";

import { submitGuestRSVP } from "@/actions/supbase.action";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { COLORS_ADAT_SUNDA } from "@/constans/colors";
import { guestSchema } from "@/lib/schemas/guest.schema";
import { formatDate, formatName } from "@/lib/utils";
import { Guest } from "@/types/guest.type";

/**
 * Wishes & RSVP form paired with a scrollable attendance and message list.
 */
export default function RSVPAdatSunda({
  id,
  name,
  guest,
}: {
  id: string;
  name: string[];
  guest: Guest[];
}) {
  const [guestList, setGuestList] = useState<Guest[]>(guest || []);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    setGuestList(guest || []);
  }, [guest]);

  const initialValues = {
    nama: formatName(name),
    kehadiran: "hadir",
    comment: "",
  };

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
        toast.success("Ucapan berhasil dikirim");
        resetForm();
        router.refresh();
      } else {
        toast.error("Gagal mengirim ucapan. Silakan coba lagi.");
      }
    });
  };

  return (
    <section
      className="px-6 py-12 text-center"
      style={{ backgroundColor: "rgba(153, 121, 73, 0.08)" }}
    >
      <AnimatedZoom type="zoomInUp">
        <h2 className="mb-2 font-britany text-[28px] text-[#333333]">Wishes</h2>
        <p className="mb-5 text-[13px] leading-[1.75] text-[#666666]">
          Berikan doa dan ucapan terbaik untuk kami.
        </p>
      </AnimatedZoom>

      <Formik
        initialValues={initialValues}
        validationSchema={guestSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, values }) => (
          <Form className="space-y-3 text-left">
            <div>
              <Field
                type="text"
                name="nama"
                placeholder="Nama Anda"
                className="w-full rounded-md border border-[#cccccc] bg-white px-3.5 py-3 text-[14px] text-[#333333] outline-none focus:border-[#997949]"
              />
              {errors.nama && touched.nama && (
                <p className="mt-1 text-[12px] text-red-600">{errors.nama}</p>
              )}
            </div>

            <div>
              <Field
                as="select"
                name="kehadiran"
                className="w-full rounded-md border border-[#cccccc] bg-white px-3.5 py-3 text-[14px] text-[#333333] outline-none focus:border-[#997949]"
              >
                <option value="hadir">Hadir</option>
                <option value="tidak hadir">Tidak Hadir</option>
              </Field>
              {errors.kehadiran && touched.kehadiran && (
                <p className="mt-1 text-[12px] text-red-600">
                  {errors.kehadiran}
                </p>
              )}
            </div>

            <div>
              <Field
                as="textarea"
                name="comment"
                placeholder="Pesan & Doa (minimal 10 karakter)"
                rows={4}
                maxLength={200}
                className="min-h-[90px] w-full resize-y rounded-md border border-[#cccccc] bg-white px-3.5 py-3 text-[14px] text-[#333333] outline-none focus:border-[#997949]"
              />
              <div className="mt-1 flex items-center justify-between">
                {errors.comment && touched.comment ? (
                  <p className="text-[12px] text-red-600">{errors.comment}</p>
                ) : (
                  <span />
                )}
                <p className="text-[11px] text-[#888888]">
                  {values.comment.length}/200 karakter
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full cursor-pointer rounded-md py-3 text-[14px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: COLORS_ADAT_SUNDA.primary }}
            >
              {isPending ? "Mengirim..." : "Kirim"}
            </button>
          </Form>
        )}
      </Formik>

      {guestList.length > 0 && (
        <div className="mx-auto mt-8 max-w-[400px] rounded bg-white p-3">
          <div className="flex max-h-[360px] flex-col gap-3 overflow-y-auto pr-1">
            {guestList.map((item) => {
              const isHadir = item.kehadiran === "hadir";
              return (
                <div
                  key={item.id}
                  className="border border-[#997949]/25 border-t-2 px-4 py-3.5 text-left"
                  style={{
                    backgroundColor: "rgba(153, 121, 73, 0.06)",
                    borderTopColor: COLORS_ADAT_SUNDA.primary,
                  }}
                >
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-newsreader text-[15px] font-semibold"
                      style={{ color: COLORS_ADAT_SUNDA.primary }}
                    >
                      {item.nama}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-bold ${
                        isHadir
                          ? "bg-[#997949]/20 text-[#997949]"
                          : "bg-red-500/15 text-red-600"
                      }`}
                    >
                      {isHadir ? "✓ Hadir" : "✗ Tidak Hadir"}
                    </span>
                  </div>
                  <p className="my-1 text-[13px] italic text-[#64461e]/80">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                  <p className="text-[11px] text-[#997949]/60">
                    {formatDate(item.created_at)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
