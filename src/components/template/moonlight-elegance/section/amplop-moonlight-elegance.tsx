"use client";

import React from "react";
import AnimatedZoom from "@/components/animation/animated-zoom";
import { useCopy } from "@/hooks/use-copy";
import { FaWhatsapp } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AmplopMoonlightElegance({
  data,
}: {
  data: {
    bank_accounts: Array<{
      bank_name: string;
      no_rek: string;
      an: string;
    }>;
    ewallet?: { [key: string]: string };
    no_wa?: string;
    btn_chat_wa?: string;
  };
}) {
  const { copied, handleCopy, copiedIndex } = useCopy();

  const splitAccount = (account: string): string[] => {
    if (!account) return ["", "", ""];
    const cleanAccount = account.replace(/\s/g, "");
    const chunkSize = Math.ceil(cleanAccount.length / 3);
    return [
      cleanAccount.slice(0, chunkSize) || "",
      cleanAccount.slice(chunkSize, chunkSize * 2) || "",
      cleanAccount.slice(chunkSize * 2) || "",
    ];
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="max-w-md mx-auto space-y-8">
        <AnimatedZoom type="zoomIn" delay={0.2}>
          <h2 className="text-4xl font-serif text-center mb-4">Wedding Gift</h2>
          <p className="text-center text-white/80 mb-8">
            Doa restu Anda adalah karunia terindah. Jika ingin memberikan tanda kasih:
          </p>
        </AnimatedZoom>

        {/* Bank Accounts */}
        {data.bank_accounts.map((account, index) => (
          <AnimatedZoom key={index} type="zoomIn" delay={0.3 + index * 0.1}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold">{account.bank_name}</h3>
                <div className="space-y-2">
                  <div className="flex justify-center gap-2 text-2xl font-mono">
                    {splitAccount(account.no_rek).map((part, i) => (
                      <span key={i}>{part}</span>
                    ))}
                  </div>
                  <p className="text-white/80">a.n. {account.an}</p>
                </div>
                <button
                  onClick={() => {
                    handleCopy(account.no_rek, index);
                    toast.success("Nomor rekening disalin!");
                  }}
                  className="px-6 py-2 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition-colors text-sm font-medium"
                >
                  {copied && copiedIndex === index ? "Tersalin!" : "Salin"}
                </button>
              </div>
            </div>
          </AnimatedZoom>
        ))}

        {/* E-Wallet */}
        {data.ewallet &&
          Object.entries(data.ewallet).map(([walletName, account], index) => (
            <AnimatedZoom
              key={`ewallet-${index}`}
              type="zoomIn"
              delay={0.4 + index * 0.1}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold">{walletName}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-center gap-2 text-2xl font-mono">
                      {splitAccount(account).map((part, i) => (
                        <span key={i}>{part}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      handleCopy(account, data.bank_accounts.length + index);
                      toast.success("Nomor e-wallet disalin!");
                    }}
                    className="px-6 py-2 bg-white text-slate-900 rounded-full hover:bg-gray-100 transition-colors text-sm font-medium"
                  >
                    {copied && copiedIndex === data.bank_accounts.length + index
                      ? "Tersalin!"
                      : "Salin"}
                  </button>
                </div>
              </div>
            </AnimatedZoom>
          ))}

        {/* WhatsApp */}
        {data.no_wa && (
          <AnimatedZoom type="zoomIn" delay={0.5}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center space-y-4">
                <p className="font-semibold">WhatsApp: {data.no_wa}</p>
                {data.btn_chat_wa && (
                  <a
                    href={`https://wa.me/${data.no_wa.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
                  >
                    <FaWhatsapp /> {data.btn_chat_wa}
                  </a>
                )}
              </div>
            </div>
          </AnimatedZoom>
        )}
      </div>
    </section>
  );
}

