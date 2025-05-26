"use client";

// ** Import React
import React, { useState } from "react";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Import UI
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

export default function RSVPNikahfix() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      className="px-6 pt-14  space-y-7 font-nikahfix"
      style={{ color: COLORS_NIKAHFIX.white }}
    >
      <div className="space-y-3">
        <h1 className="font-nikahfix text-[24px] font-semibold text-center">
          KIRIM UCAPAN
        </h1>

        <p className="text-[16px]  text-center">
          Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
          kehadiran
        </p>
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
            {/* Add your form content here */}
            <form action="" className="space-y-7 mt-2">
              <div className="space-y-1">
                <Label className="font-nikahfix text-[17px]">
                  Nama<span className="text-red-500">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="Nama Anda"
                  size={30}
                  className="py-6"
                />
              </div>

              <div className="space-y-1">
                <Label className="font-nikahfix text-[17px]">
                  Kehadiran<span className="text-red-500">*</span>
                </Label>
                <Select>
                  <SelectTrigger className="py-6 w-full">
                    <SelectValue
                      className="text-[16px] font-nikahfix placeholder:text-[16px]"
                      placeholder="Pilih Kehadiran"
                    />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="hadir">Hadir</SelectItem>
                    <SelectItem value="tidak hadir">Tidak Hadir</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="font-nikahfix text-[17px]">
                  Ucapan<span className="text-red-500">*</span>
                </Label>
                <textarea
                  placeholder="Ucapan Anda"
                  rows={5}
                  maxLength={200}
                  className="resize-none placeholder:text-[16px] w-full overflow-y-auto border-white border rounded-md p-2"
                />
              </div>

              <button
                type="submit"
                className="text-white px-6  py-3 w-full flex justify-center mx-auto items-center rounded-full text-[16px] font-semibold"
                style={{ backgroundColor: COLORS_NIKAHFIX.red }}
              >
                KIRIM
              </button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Comments */}
        <div
          className="h-[482px] overflow-y-scroll space-y-5"
          style={{ borderColor: COLORS_NIKAHFIX.gray }}
        >
          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="p-3 rounded-sm"
            style={{ backgroundColor: COLORS_NIKAHFIX.white }}
          >
            <div className="flex items-start gap-2">
              <div className="bg-red-500 font-nikahfix text-[16px] rounded-full p-2 w-8 h-8 flex items-center justify-center">
                AG
              </div>

              <div className="space-y-0">
                <div className="flex items-center gap-2">
                  <h1
                    className="font-nikahfix text-[16px] font-bold"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Alvitto Aprlian Gumay
                  </h1>

                  <div className="bg-sky-500 font-nikahfix text-[12px] rounded-3xl px-2 h-5 flex items-center justify-center">
                    Hadir
                  </div>
                </div>

                <div className="space-y-2">
                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.black }}
                  >
                    Urri Dewi Angesti Urri Dewi Angesti Hadir Selamat menempuh
                    hidup baru ka dini , semoga menjadi keluarga yang sakinah
                    mawadah warohmah . Aamiin 🤲🥰
                  </p>

                  <p
                    className="text-[14px]"
                    style={{ color: COLORS_NIKAHFIX.gray }}
                  >
                    18 May 2025 at 13.43
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
