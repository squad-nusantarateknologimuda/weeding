// ** UI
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
import Text from "@/components/ui/text";
import { Textarea } from "@/components/ui/textarea";

// ** Action
import { submitGuestRSVP } from "@/actions/supbase.action";

// ** Utils
import { COLORS_ADAT_JAWA } from "@/constans/colors";
import { guestSchema } from "@/lib/schemas/guest.schema";
import { formatDate, formatName } from "@/lib/utils";

// ** Formik
import { Field, Form, Formik } from "formik";

// ** Next
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";
import { Guest } from "@/types/guest.type";
import Image from "next/image";

export default function RSVPAdatJawa({
  id,
  name,
  guest,
  hideHeader = false,
}: {
  id: string;
  name: string[];
  guest: Guest[];
  hideHeader?: boolean;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();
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
        toast.success("Konfirmasi berhasil dikirim");
        router.refresh();
        resetForm();
      } else {
        toast.error("Gagal mengirim konfirmasi");
      }
    });
  };

  // * Jika digunakan dalam modal (hideHeader), langsung tampilkan form
  if (hideHeader) {
    return (
      <div className="space-y-6">
        {/* * Browser-like header */}
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-t-lg"
          style={{ backgroundColor: COLORS_ADAT_JAWA.cream }}
        >
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div
            className="flex-1 px-3 py-1 rounded text-sm"
            style={{ backgroundColor: COLORS_ADAT_JAWA.white }}
          >
            wedesignku.com
          </div>
        </div>

        <div className="flex justify-center my-4">
          <div className="relative w-24 h-24">
            <Image
              src="/assets/images/logo/wedesign.png"
              alt="basket"
              width={96}
              height={96}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <Text
          font="javanese"
          size={14}
          color={COLORS_ADAT_JAWA.black}
          className="text-center mb-4"
        >
          Mohon konfirmasi kehadiran Anda dengan mengisi form di bawah ini.
        </Text>

        <Formik
          initialValues={initialValues}
          validationSchema={guestSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form className="space-y-5">
              <div className="space-y-1">
                <Label className="font-javanese text-[16px]">
                  Nama<span className="text-red-500">*</span>
                </Label>
                <Field
                  as={Input}
                  type="text"
                  name="nama"
                  placeholder="Nama Anda"
                  className={`py-3 ${
                    errors.nama && touched.nama
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                {errors.nama && touched.nama && (
                  <p className="text-red-500 text-sm">{errors.nama}</p>
                )}
              </div>

              <div className="space-y-1">
                <Label className="font-javanese text-[16px]">
                  Kehadiran<span className="text-red-500">*</span>
                </Label>
                <Select
                  name="kehadiran"
                  value={values.kehadiran}
                  onValueChange={(value) => setFieldValue("kehadiran", value)}
                >
                  <SelectTrigger
                    className={`py-3 w-full border-gray-300 ${
                      errors.kehadiran && touched.kehadiran
                        ? "border-red-500"
                        : ""
                    }`}
                  >
                    <SelectValue
                      className="text-[16px] font-javanese"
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
                <Label className="font-javanese text-[16px]">
                  Tulis ucapan atau doa untuk kami...
                </Label>
                <Field
                  as={Textarea}
                  name="comment"
                  placeholder="Ucapan Anda"
                  rows={4}
                  maxLength={200}
                  className={`resize-none placeholder:text-[16px] w-full overflow-y-auto border rounded-md p-3 ${
                    errors.comment && touched.comment
                      ? "border-red-500"
                      : "border-gray-300"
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
                className="w-full px-6 py-3 rounded-lg text-[18px] font-bold font-javanese disabled:opacity-50 transition-transform hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.orange,
                  color: COLORS_ADAT_JAWA.white,
                }}
              >
                {isPending ? "Mengirim..." : "Kirim Konfirmasi"}
              </button>
            </Form>
          )}
        </Formik>

        {/* * Guest messages */}
        {guest.length > 0 && (
          <div className="max-h-[300px] overflow-y-scroll space-y-4 mt-6">
            {guest.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-lg border-2"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.white,
                  borderColor: COLORS_ADAT_JAWA.gold,
                }}
              >
                <div className="space-y-2">
                  <Text
                    font="javanese"
                    size={18}
                    color={COLORS_ADAT_JAWA.maroon}
                    className="font-bold"
                  >
                    {item.nama}
                  </Text>

                  <Text
                    font="javanese"
                    size={15}
                    color={COLORS_ADAT_JAWA.black}
                  >
                    {item.comment}
                  </Text>

                  <Text
                    font="javanese"
                    size={13}
                    color={COLORS_ADAT_JAWA.black}
                    className="opacity-60"
                  >
                    {formatDate(item.created_at)}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // * Jika digunakan standalone (tidak dalam modal)
  return (
    <section className="relative py-5 px-5">
      <div className="space-y-6">
        <div className="text-center">
          <div
            className="inline-block px-6 py-3 rounded-full border-2"
            style={{
              backgroundColor: COLORS_ADAT_JAWA.cream,
              borderColor: COLORS_ADAT_JAWA.gold,
            }}
          >
            <Text
              font="javanese"
              size={32}
              color={COLORS_ADAT_JAWA.maroon}
              className="font-bold"
            >
              Konfirmasi Kehadiran
            </Text>
          </div>
        </div>

        <div className="max-w-md mx-auto space-y-6">
          <Text
            font="javanese"
            size={16}
            color={COLORS_ADAT_JAWA.black}
            className="text-center"
          >
            Silahkan konfirmasi kehadiran dan berikan ucapan terbaik untuk kami.
          </Text>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <button
                className="w-full px-6 py-3 rounded-lg text-[18px] font-bold font-javanese transition-transform hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.orange,
                  color: COLORS_ADAT_JAWA.white,
                }}
              >
                Konfirmasi Kehadiran
              </button>
            </DialogTrigger>
            <DialogContent
              className="bg-[#F5F5F5] text-black border-2 max-w-md mx-auto"
              style={{ borderColor: COLORS_ADAT_JAWA.gold }}
            >
              <RSVPAdatJawa
                id={id}
                name={name}
                guest={guest}
                hideHeader={true}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
