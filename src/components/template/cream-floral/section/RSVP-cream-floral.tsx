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

// ** Action
import { submitGuestRSVP } from "@/actions/supbase.action";

// ** Utils
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { guestSchema } from "@/lib/schemas/guest.schema";
import { formatName } from "@/lib/utils";

// ** Formik
import { Field, Form, Formik } from "formik";

// ** Next
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

export default function RSVPCreamFloral({
  id,
  name,
}: {
  id: string;
  name: string[];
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
        toast.success("Ucapan berhasil dikirim");
        router.refresh();
        resetForm();
      } else {
        toast.error("Gagal mengirim ucapan");
      }
    });
  };
  return (
    <section className="bg-gradient-to-b from-[#AF9E81] to-[#FFF7EA] ">
      <div className="py-8 px-5 space-y-10 text-center">
        <div className="space-y-8">
          <Text font="sfpro" size={20} color={COLORS_CREAM_FLORAL.white}>
            KIRIM UCAPAN
          </Text>

          <Text
            font="sfpro"
            className="max-w-xs mx-auto"
            size={15}
            color={COLORS_CREAM_FLORAL.white}
          >
            Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
            kehadiran
          </Text>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <button
                className="text-white px-6 py-3 w-[80%] flex justify-center mx-auto items-center rounded-full text-[16px] font-semibold"
                style={{ backgroundColor: COLORS_CREAM_FLORAL.yellow }}
              >
                CONFIRMATION
              </button>
            </DialogTrigger>
            <DialogContent
              className="bg-[#F5F5F5] text-black border"
              style={{ borderColor: COLORS_CREAM_FLORAL.white }}
            >
              <DialogHeader>
                <DialogTitle className="text-[20px]">KIRIM UCAPAN</DialogTitle>
              </DialogHeader>

              <Formik
                initialValues={initialValues}
                validationSchema={guestSchema}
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
                        className={`py-6  ${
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
                          className={`py-6 w-full border-gray-300 ${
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
                          <SelectItem value="tidak hadir">
                            Tidak Hadir
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.kehadiran && touched.kehadiran && (
                        <p className="text-red-500 text-sm">
                          {errors.kehadiran}
                        </p>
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
                      className="text-white px-6 disabled:opacity-50 py-3 w-full flex justify-center mx-auto items-center rounded-full text-[16px] font-semibold"
                      style={{ backgroundColor: COLORS_CREAM_FLORAL.yellow }}
                    >
                      {isPending ? "Mengirim..." : "KIRIM"}
                    </button>
                  </Form>
                )}
              </Formik>
            </DialogContent>
          </Dialog>
        </div>

        <div className="h-[482px] overflow-y-scroll space-y-5">
          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
