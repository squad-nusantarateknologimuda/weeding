"use client";

import { Check, Copy, Landmark } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";

import { COLORS_BOTANICAL_BLUE } from "@/constans/colors";
import { BotanicalBlueGiftType } from "@/types/botanical-blue.type";

import { BotanicalCornerOrnament, BotanicalDivider } from "./ornaments-botanical-blue";

interface GiftBotanicalBlueProps {
  gift?: BotanicalBlueGiftType[];
}

/**
 * Digital Wedding Gift section with copy-to-clipboard bank account cards styled
 * in warm cream, sage green, and botanical blue accents.
 */
export default function GiftBotanicalBlue({ gift }: GiftBotanicalBlueProps) {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  if (!gift || gift.length === 0) return null;

  const handleCopy = async (rekening: string, bank: string) => {
    try {
      await navigator.clipboard.writeText(rekening);
      setCopiedAccount(rekening);
      toast.success(`Nomor rekening ${bank} berhasil disalin`);
      setTimeout(() => setCopiedAccount(null), 2200);
    } catch {
      toast.error("Gagal menyalin nomor rekening");
    }
  };

  return (
    <section
      id="gift"
      className="px-6 py-12"
      style={{ backgroundColor: COLORS_BOTANICAL_BLUE.cream }}
    >
      <div className="mb-7 text-center">
        <p className="font-sans-pro text-[11px] font-semibold uppercase tracking-[0.24em] text-[#596C60]">
          Tanda Kasih
        </p>
        <h2 className="mt-1 font-newsreader text-3xl font-medium text-[#0D3663]">
          Wedding Gift
        </h2>
        <p className="mx-auto mt-2 max-w-xs font-sans-pro text-xs leading-relaxed text-[#5B615D]">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi
          adalah ungkapan tanda kasih Anda, silakan melalui rekening berikut:
        </p>
        <BotanicalDivider />
      </div>

      <div className="space-y-4">
        {gift.map((item) => {
          const isCopied = copiedAccount === item.rekening;
          return (
            <div
              key={`${item.bank}-${item.rekening}`}
              className="relative overflow-hidden rounded-2xl border border-[#8B6F56]/25 bg-[#FAF6EE] p-5 shadow-xs"
            >
              <BotanicalCornerOrnament position="top-right" className="h-16 w-16 opacity-60" />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="space-y-1 text-left">
                  <p className="inline-flex items-center gap-1.5 font-sans-pro text-xs font-semibold uppercase tracking-wider text-[#596C60]">
                    <Landmark className="h-3.5 w-3.5" />
                    <span>{item.bank}</span>
                  </p>
                  <p className="font-newsreader text-xl font-semibold tracking-wide text-[#0D3663]">
                    {item.rekening}
                  </p>
                  <p className="font-sans-pro text-xs text-[#5B615D]">
                    a.n. <span className="font-medium text-[#242A27]">{item.an}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.rekening, item.bank)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#0D3663]/25 bg-white px-3.5 py-2 font-sans-pro text-xs font-medium text-[#0D3663] transition-colors hover:bg-[#0D3663] hover:text-white"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
