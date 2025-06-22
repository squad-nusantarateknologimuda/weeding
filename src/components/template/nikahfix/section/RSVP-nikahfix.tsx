"use client";

import React, { useTransition } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { COLORS_NIKAHFIX } from "@/constans/colors";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AnimatedMotion from "@/components/animation/animated-motion";
import FadeMotion from "@/components/animation/fade-motion";
import { submitGuestRSVP } from "@/actions/supbase.action";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { containsBadWords, formatDate, formatName } from "@/lib/utils";
import { Guest } from "@/types/guest.type";

const validationSchema = Yup.object().shape({
  nama: Yup.string()
    .required("Nama harus diisi")
    .min(3, "Nama minimal 3 karakter")
    .max(50, "Nama maksimal 50 karakter")
    .test(
      "no-bad-words",
      "Nama mengandung kata yang tidak pantas",
      (value) => !containsBadWords(value || "")
    ),
  kehadiran: Yup.string()
    .required("Kehadiran harus dipilih")
    .notOneOf(["pilih"], "Silakan pilih kehadiran"),
  comment: Yup.string()
    .required("Ucapan harus diisi")
    .min(10, "Ucapan minimal 10 karakter")
    .max(200, "Ucapan maksimal 200 karakter")
    .test(
      "no-bad-words",
      "Ucapan mengandung kata yang tidak pantas",
      (value) => !containsBadWords(value || "")
    ),
});

export default function RSVPNikahfix({
  guest,
  id,
  name,
}: {
  guest: Guest[];
  id: string;
  name: string[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const initialValues = {
    nama: formatName(name),
    kehadiran: "",
    comment: "",
  };

  const handleSubmit = async (
    values: typeof initialValues,
    { resetForm }: { resetForm: () => void }
  ) => {
    startTransition(async () => {
      const result = await submitGuestRSVP(id, values);

      if (result) {
        setIsOpen(false);
        toast.success("Ucapan berhasil dikirim");
        router.refresh();
        resetForm();
      } else {
        toast.error("Gagal mengirim ucapan");
      }
    });
  };

  return (
    <section
      className="px-6 pt-14 space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-3">
        <AnimatedMotion duration={2}>
          <h1 className="font-nikahfix text-[24px] font-semibold text-center">
            KIRIM UCAPAN
          </h1>
        </AnimatedMotion>

        <AnimatedMotion duration={2}>
          <p className="text-[16px] text-center">
            Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
            kehadiran
          </p>
        </AnimatedMotion>
      </div>

      <div className="space-y-10">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <button
              className="text-white px-6 py-3 w-[80%] flex justify-center mx-auto items-center rounded-full text-[16px] font-semibold"
              style={{ backgroundColor: COLORS_NIKAHFIX.red }}
            >
              CONFIRMATION
            </button>
          </DialogTrigger>
          <DialogContent
            className="bg-black text-white border"
            style={{ borderColor: COLORS_NIKAHFIX.white }}
          >
            <DialogHeader>
              <DialogTitle className="text-[20px]">KIRIM UCAPAN</DialogTitle>
            </DialogHeader>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, values, setFieldValue }) => (
                <Form className="space-y-7 mt-2">
                  <div className="space-y-1">
                    <Label className="font-nikahfix text-[17px]">
                      Nama<span className="text-red-500">*</span>
                    </Label>
                    <Field
                      as={Input}
                      type="text"
                      name="nama"
                      placeholder="Nama Anda"
                      size={30}
                      className={`py-6 ${
                        errors.nama && touched.nama ? "border-red-500" : ""
                      }`}
                    />
                    {errors.nama && touched.nama && (
                      <p className="text-red-500 text-sm">{errors.nama}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <Label className="font-nikahfix text-[17px]">
                      Kehadiran<span className="text-red-500">*</span>
                    </Label>
                    <Select
                      name="kehadiran"
                      value={values.kehadiran}
                      onValueChange={(value) =>
                        setFieldValue("kehadiran", value)
                      }
                    >
                      <SelectTrigger
                        className={`py-6 w-full ${
                          errors.kehadiran && touched.kehadiran
                            ? "border-red-500"
                            : ""
                        }`}
                      >
                        <SelectValue
                          className="text-[16px] font-nikahfix placeholder:text-[16px]"
                          placeholder="Pilih Kehadiran"
                        />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="pilih" disabled>
                          Pilih Kehadiran
                        </SelectItem>
                        <SelectItem value="hadir">Hadir</SelectItem>
                        <SelectItem value="tidak hadir">Tidak Hadir</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.kehadiran && touched.kehadiran && (
                      <p className="text-red-500 text-sm">{errors.kehadiran}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <Label className="font-nikahfix text-[17px]">
                      Ucapan<span className="text-red-500">*</span>
                    </Label>
                    <Field
                      as="textarea"
                      name="comment"
                      placeholder="Ucapan Anda"
                      rows={5}
                      maxLength={200}
                      className={`resize-none placeholder:text-[16px] w-full overflow-y-auto border rounded-md p-2 ${
                        errors.comment && touched.comment
                          ? "border-red-500"
                          : "border-white"
                      }`}
                    />
                    {errors.comment && touched.comment && (
                      <p className="text-red-500 text-sm">{errors.comment}</p>
                    )}
                    <p className="text-sm text-gray-400">
                      {values.comment.length}/200 karakter
                    </p>
                  </div>

                  <button
                    disabled={isPending}
                    type="submit"
                    className="text-white px-6 disabled:opacity-50 py-3 w-full flex justify-center mx-auto items-center rounded-full text-[16px] font-semibold"
                    style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                  >
                    {isPending ? "Mengirim..." : "KIRIM"}
                  </button>
                </Form>
              )}
            </Formik>
          </DialogContent>
        </Dialog>

        {/* Comments */}
        <FadeMotion duration={2}>
          <div
            className="h-[482px] overflow-y-scroll space-y-5"
            style={{ borderColor: COLORS_NIKAHFIX.gray }}
          >
            {guest.map((item, index) => (
              <div
                key={index}
                className="p-3 rounded-sm"
                style={{ backgroundColor: COLORS_NIKAHFIX.white }}
              >
                <div className="flex items-start gap-2">
                  <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                    {item.nama.charAt(0)}
                  </div>

                  <div className="space-y-0 w-full">
                    <div className="flex items-start justify-between gap-2">
                      <h1
                        className="font-nikahfix text-[16px] font-bold line-clamp-2"
                        style={{ color: COLORS_NIKAHFIX.black }}
                      >
                        {item.nama}
                      </h1>

                      <div
                        className={`font-nikahfix text-[13px] font-medium rounded-3xl px-2 h-5 flex items-center justify-center shrink-0 ${
                          item.kehadiran === "hadir"
                            ? "bg-green-500"
                            : "bg-sky-500"
                        }`}
                      >
                        {item.kehadiran}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p
                        className="text-[14px]"
                        style={{ color: COLORS_NIKAHFIX.black }}
                      >
                        {item.comment}
                      </p>

                      <p
                        className="text-[12px] font-medium"
                        style={{ color: COLORS_NIKAHFIX.gray }}
                      >
                        {formatDate(item.created_at)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeMotion>
      </div>
    </section>
  );
}
