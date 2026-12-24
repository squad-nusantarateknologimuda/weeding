"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

// ** UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AnimatedZoom from "@/components/animation/animated-zoom";
import Text from "@/components/ui/text";

// ** Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";

// ** Section Components
import AboutUsAdatJawa from "./about-us-adat-jawa";
import GalleryAdatJawa from "./gallery-adat-jawa";
import LoveStoryAdatJawa from "./love-story-adat-jawa";
import DateVenueAdatJawa from "./date-venue-adat-jawa";
import DressCodeAdatJawa from "./dress-code-adat-jawa";
import RSVPAdatJawa from "./rsvp-adat-jawa";
import GiftAdatJawa from "./gift-adat-jawa";

// ** Types
import { AdatJawaDataType } from "@/types/adat-jawa.type";
import { Guest } from "@/types/guest.type";

interface MenuIconSize {
  wrapper: string;
  img: { width: number; height: number; className?: string };
  box: { width: number; height: number };
}

interface MenuItem {
  id: string;
  label: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
    transform?: string;
  };
  icon: string;
  component: React.ReactNode;
  iconSize?: MenuIconSize;
}

// ---- LihatPesanModalButton (local proper types) ----

type LihatPesanModalButtonProps = {
  guest: Guest[];
};

function LihatPesanModalButton({ guest }: LihatPesanModalButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="bg-[#FEC6C6] hover:bg-[#efafaf] hover:scale-105 cursor-pointer text-black border border-slate-900 text-base sm:text-lg px-2 py-2 rounded-lg shadow font-lora flex items-center"
        type="button"
        aria-label="Lihat Pesan"
        style={{ minWidth: 38, minHeight: 38 }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <polyline points="16 3 12 7 8 3" />
        </svg>
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-[#fff] border border-pink-300 rounded-xl p-6 shadow-xl max-w-sm w-full relative"
            style={{ minHeight: 180 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 text-center font-lora font-semibold text-lg text-pink-900">
              Pesan dari Tamu
            </div>
            <div className="overflow-y-auto max-h-56 flex flex-col gap-2">
              {(guest || []).filter((g) => g.comment && g.comment.trim())
                .length === 0 && (
                <div className="text-center text-gray-400">
                  Belum ada pesan masuk.
                </div>
              )}
              {(guest || [])
                .filter((g) => g.comment && g.comment.trim())
                .map((g, idx) => (
                  <div
                    key={idx}
                    className="text-black text-sm sm:text-base leading-5 break-words"
                  >
                    <div className="font-semibold text-base sm:text-lg text-black bg-[#FEC6C6] border border-slate-900 inline-block px-3 rounded-lg font-lora mb-1">
                      {g.nama}
                    </div>
                    <div className="text-[#333333] text-sm sm:text-base leading-5 break-words py-1">
                      {g.comment}
                    </div>
                  </div>
                ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setOpen(false)}
                className="bg-[#FEC6C6] hover:bg-[#efafaf] hover:scale-105 cursor-pointer text-black border border-slate-900 text-base sm:text-lg px-4 py-2 rounded-lg shadow font-lora flex items-center"
                type="button"
                aria-label="Tutup"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function MainRoomMenuAdatJawa({
  data,
  guest,
  invitation_name,
  isPlaying,
  toggleMusic,
}: {
  data: AdatJawaDataType;
  guest: Guest[];
  invitation_name: string[];
  isPlaying: boolean;
  toggleMusic: () => void;
}) {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [clickedItem, setClickedItem] = useState<string | null>(null);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);
  const [showInfoTooltip, setShowInfoTooltip] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showRSVPBox, setShowRSVPBox] = useState(true);

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem("adat-jawa-welcome-seen");
    if (!hasSeenWelcome) {
      setShowWelcomeModal(true);
    }
  }, []);

  // for automatic scroll to bottom
  const thanksBoxRef = useRef<HTMLDivElement | null>(null);

  // scroll guestbook to bottom (so newest at bottom)
  useEffect(() => {
    if (thanksBoxRef.current) {
      thanksBoxRef.current.scrollTop = thanksBoxRef.current.scrollHeight;
    }
  }, [guest, showRSVPBox]);

  const menuIconSizes: Record<string, MenuIconSize> = {
    gallery: {
      wrapper: "w-16 h-16",
      img: { width: 100, height: 100, className: "" },
      box: { width: 100, height: 100 },
    },
    "love-story": {
      wrapper: "w-20 h-20",
      img: { width: 90, height: 90, className: "" },
      box: { width: 80, height: 80 },
    },
    "date-venue": {
      wrapper: "w-14 h-14",
      img: { width: 56, height: 56, className: "" },
      box: { width: 56, height: 56 },
    },
    "about-us": {
      wrapper: "w-20 h-20",
      img: { width: 140, height: 140, className: "" },
      box: { width: 140, height: 140 },
    },
    "dress-code": {
      wrapper: "w-14 h-14",
      img: { width: 56, height: 56, className: "" },
      box: { width: 56, height: 56 },
    },
    rsvp: {
      wrapper: "w-20 h-20",
      img: { width: 80, height: 80, className: "" },
      box: { width: 80, height: 80 },
    },
    gift: {
      wrapper: "w-14 h-14",
      img: { width: 56, height: 56, className: "" },
      box: { width: 56, height: 56 },
    },
  };

  const menuItems: MenuItem[] = [
    {
      id: "gallery",
      label: "Gallery",
      position: { top: "15%", left: "6%" },
      icon: "/assets/images/cindra/asetmodaloverlay/gallery.webp",
      component: <GalleryAdatJawa data={data.gallery} hideHeader />,
      iconSize: menuIconSizes["gallery"],
    },
    {
      id: "love-story",
      label: "Love Story",
      position: { top: "10%", left: "50%", transform: "translateX(-50%)" },
      icon: "/assets/images/cindra/asetmodaloverlay/story.png",
      component: <LoveStoryAdatJawa data={data.love_story} hideHeader />,
      iconSize: menuIconSizes["love-story"],
    },
    {
      id: "date-venue",
      label: "Date & Venue",
      position: { top: "12%", right: "8%" },
      icon: "/assets/images/cindra/asetmodaloverlay/datevenue.png",
      component: <DateVenueAdatJawa data={data.date_venue} hideHeader />,
      iconSize: menuIconSizes["date-venue"],
    },
    {
      id: "about-us",
      label: "About Us",
      position: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
      icon: "/assets/images/cindra/asetmodaloverlay/aboutusjawa.png",
      component: <AboutUsAdatJawa data={data.bridge_groom} hideHeader />,
      iconSize: menuIconSizes["about-us"],
    },
    {
      id: "dress-code",
      label: "Dress Code",
      position: { top: "50%", right: "8%" },
      icon: "/assets/images/cindra/asetmodaloverlay/gallery.webp", // * placeholder
      component: <DressCodeAdatJawa data={data.dress_code} hideHeader />,
      iconSize: menuIconSizes["dress-code"],
    },
    {
      id: "rsvp",
      label: "RSVP",
      position: { bottom: "25%", right: "8%" },
      icon: "/assets/images/cindra/asetmodaloverlay/rsvpjawa.png",
      component: (
        <div>
          <RSVPAdatJawa
            id={data.name}
            name={invitation_name || []}
            guest={guest || []}
            hideHeader
          />
        </div>
      ),
      iconSize: menuIconSizes["rsvp"],
    },
    {
      id: "gift",
      label: "Gift",
      position: { bottom: "15%", right: "8%" },
      icon: "/assets/images/cindra/asetmodaloverlay/gift.png",
      component: <GiftAdatJawa data={data.gift} hideHeader />,
      iconSize: menuIconSizes["gift"],
    },
  ];

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Informasi ikon */}
      <button
        onClick={() => setShowWelcomeModal(true)}
        onMouseEnter={() => setShowInfoTooltip(true)}
        onMouseLeave={() => setShowInfoTooltip(false)}
        className="absolute top-4 left-4 z-30 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{
          backgroundColor: "#FF69B4",
          border: "2px solid #FF69B4",
        }}
      >
        <Text
          font="javanese"
          size={20}
          color={COLORS_ADAT_JAWA.white}
          className="font-bold"
        >
          i
        </Text>
        {showInfoTooltip && (
          <div className="absolute top-full left-0 mt-2 w-64 z-40">
            <div
              className="px-4 py-3 rounded-xl border-2 shadow-2xl"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.white,
                borderColor: COLORS_ADAT_JAWA.gold,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                >
                  <Text
                    font="javanese"
                    size={14}
                    color={COLORS_ADAT_JAWA.white}
                    className="font-bold"
                  >
                    i
                  </Text>
                </div>
                <Text
                  font="javanese"
                  size={18}
                  color={COLORS_ADAT_JAWA.maroon}
                  className="font-bold"
                >
                  Keterangan
                </Text>
              </div>
              <Text font="javanese" size={14} color={COLORS_ADAT_JAWA.black}>
                Klik untuk melihat informasi tentang elemen-elemen interaktif
              </Text>
            </div>
          </div>
        )}
      </button>

      {/* Tombol Musik */}
      <div className="absolute top-4 right-4 z-30 flex flex-col gap-2">
        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Matikan musik" : "Nyalakan musik"}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: COLORS_ADAT_JAWA.maroon,
            border: `2px solid ${COLORS_ADAT_JAWA.gold}`,
            color: COLORS_ADAT_JAWA.cream,
          }}
        >
          {isPlaying ? (
            <>
              <svg
                className="h-4 w-4 animate-pulse"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: COLORS_ADAT_JAWA.gold }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
              <span>Musik: ON</span>
            </>
          ) : (
            <>
              <svg
                className="h-4 w-4 opacity-75"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: COLORS_ADAT_JAWA.cream }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9l4 4m0-4l-4 4"
                />
              </svg>
              <span>Musik: OFF</span>
            </>
          )}
        </button>
      </div>

      {/* Menu Items / Mode */}
      {menuItems.map((item, index) => {
        const iconSize = item.iconSize || {
          wrapper: "w-14 h-14",
          img: { width: 56, height: 56 },
          box: { width: 56, height: 56 },
        };
        return (
          <AnimatedZoom key={item.id} delay={index * 0.1} type="zoomIn">
            <button
              onClick={() => {
                setClickedItem(item.id);
                setOpenModal(item.id);
                setShowTooltip(null);
                setTimeout(() => setClickedItem(null), 1800);
              }}
              onMouseEnter={() => setShowTooltip(item.id)}
              onMouseLeave={() => setShowTooltip(null)}
              className={`absolute group cursor-pointer transition-all duration-300 hover:scale-110 z-20`}
              style={{
                ...item.position,
              }}
            >
              {showTooltip === item.id && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 z-30 w-48">
                  <div
                    className="px-4 py-3 rounded-xl border-2 shadow-2xl"
                    style={{
                      backgroundColor: COLORS_ADAT_JAWA.white,
                      borderColor: COLORS_ADAT_JAWA.gold,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: COLORS_ADAT_JAWA.gold }}
                      >
                        <Text
                          font="javanese"
                          size={14}
                          color={COLORS_ADAT_JAWA.white}
                          className="font-bold"
                        >
                          i
                        </Text>
                      </div>
                      <Text
                        font="javanese"
                        size={18}
                        color={COLORS_ADAT_JAWA.maroon}
                        className="font-bold"
                      >
                        {item.label}
                      </Text>
                    </div>
                    <Text
                      font="javanese"
                      size={14}
                      color={COLORS_ADAT_JAWA.black}
                      className="text-center"
                    >
                      Klik untuk melihat detail
                    </Text>
                    <div
                      className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1"
                      style={{
                        width: 0,
                        height: 0,
                        borderLeft: "10px solid transparent",
                        borderRight: "10px solid transparent",
                        borderTop: `10px solid ${COLORS_ADAT_JAWA.gold}`,
                      }}
                    />
                  </div>
                </div>
              )}

              <div
                className={`light-outline relative rounded-full border-2 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:shadow-2xl group-hover:border-gold-400 overflow-hidden ${
                  iconSize.wrapper
                } ${
                  clickedItem === item.id
                    ? "animate-[zoomOut_0.6s_ease-in-out_3]"
                    : ""
                }`}
                style={{
                  backgroundColor: COLORS_ADAT_JAWA.white,
                  borderColor: COLORS_ADAT_JAWA.gold,
                  width:
                    iconSize.box && iconSize.box.width
                      ? iconSize.box.width
                      : undefined,
                  height:
                    iconSize.box && iconSize.box.height
                      ? iconSize.box.height
                      : undefined,
                  minWidth:
                    iconSize.box && iconSize.box.width
                      ? iconSize.box.width
                      : undefined,
                  minHeight:
                    iconSize.box && iconSize.box.height
                      ? iconSize.box.height
                      : undefined,
                }}
              >
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={iconSize.img.width}
                  height={iconSize.img.height}
                  className={`object-contain ${iconSize.img.className || ""}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    padding: "0.375rem",
                  }}
                />
              </div>
            </button>
          </AnimatedZoom>
        );
      })}

      {/* Modal Overlay Menu */}
      {menuItems.map((item) => (
        <Dialog
          key={item.id}
          open={openModal === item.id}
          onOpenChange={(open) => {
            if (!open) {
              setOpenModal(null);
            }
          }}
        >
          <DialogContent
            className="max-w-md max-h-[90vh] overflow-y-auto bg-[#F5F5F5] border-2 p-0"
            style={{ borderColor: COLORS_ADAT_JAWA.gold }}
          >
            {item.id !== "rsvp" && (
              <DialogHeader className="px-6 pt-6">
                <DialogTitle
                  className="text-center font-javanese font-bold text-[24px]"
                  style={{ color: COLORS_ADAT_JAWA.maroon }}
                >
                  {item.label}
                </DialogTitle>
              </DialogHeader>
            )}
            <div className={item.id === "rsvp" ? "" : "px-6 pb-6"}>
              {item.component}
            </div>
          </DialogContent>
        </Dialog>
      ))}

      {/* Welcome Modal */}
      <Dialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
        <DialogContent
          className="max-w-md max-h-[90vh] overflow-y-auto bg-[#F5F5F5] border-2 p-0"
          style={{ borderColor: COLORS_ADAT_JAWA.gold }}
        >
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

          <DialogHeader className="px-6 pt-6">
            <DialogTitle
              className="text-center font-javanese font-bold text-[24px]"
              style={{ color: COLORS_ADAT_JAWA.maroon }}
            >
              Selamat Datang di Ruangan Interaktif! 🎉
            </DialogTitle>
          </DialogHeader>

          <div className="px-6 pb-6 space-y-6">
            <Text
              font="javanese"
              size={16}
              color={COLORS_ADAT_JAWA.black}
              className="text-center"
            >
              Klik elemen-elemen di dalam ruangan ini untuk menemukan kejutan
              dan informasi penting seputar hari istimewa kami.
            </Text>

            <div className="space-y-4">
              {menuItems.map((item) => {
                const iconSize = item.iconSize || {
                  wrapper: "w-14 h-14",
                  img: { width: 56, height: 56 },
                  box: { width: 56, height: 56 },
                };
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-lg border"
                    style={{
                      backgroundColor: COLORS_ADAT_JAWA.white,
                      borderColor: COLORS_ADAT_JAWA.gold,
                    }}
                  >
                    <div
                      className="relative flex-shrink-0"
                      style={{
                        width: iconSize.box.width,
                        height: iconSize.box.height,
                        minWidth: iconSize.box.width,
                        minHeight: iconSize.box.height,
                      }}
                    >
                      <Image
                        src={item.icon}
                        alt={item.label}
                        width={iconSize.img.width}
                        height={iconSize.img.height}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <div className="flex-1">
                      <Text
                        font="javanese"
                        size={18}
                        color={COLORS_ADAT_JAWA.maroon}
                        className="font-bold mb-1"
                      >
                        {item.label === "About Us"
                          ? "Tentang Kami"
                          : item.label === "Love Story"
                          ? "Kisah Cinta Kami"
                          : item.label === "Gallery"
                          ? "Galeri Cerita Kami"
                          : item.label === "Date & Venue"
                          ? "Waktu & Tempat"
                          : item.label === "Dress Code"
                          ? "Busana & Nuansa"
                          : item.label === "RSVP"
                          ? "Konfirmasi Kehadiran"
                          : item.label === "Gift"
                          ? "Wedding Gift"
                          : item.label}
                      </Text>
                      <Text
                        font="javanese"
                        size={14}
                        color={COLORS_ADAT_JAWA.black}
                      >
                        {item.label === "About Us"
                          ? "Lihat momen spesial kami sebagai pasangan yang sedang berbahagia."
                          : item.label === "Love Story"
                          ? "Ikuti kisah kami dari pertemuan pertama hingga jadi satu tujuan."
                          : item.label === "Gallery"
                          ? "Lihat momen kebersamaan kami yang penuh warna dan cerita."
                          : item.label === "Date & Venue"
                          ? "Lihat lokasi akad dan resepsi lengkap dengan petunjuk arah ke tempat acara."
                          : item.label === "Dress Code"
                          ? "Kenali warna pilihan kami agar kamu bisa tampil serasi di hari istimewa."
                          : item.label === "RSVP"
                          ? "Konfirmasi kehadiran Anda dan berikan ucapan terbaik untuk kami."
                          : item.label === "Gift"
                          ? "Informasi rekening untuk hadiah pernikahan kami."
                          : "Klik untuk melihat detail"}
                      </Text>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowWelcomeModal(false);
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("adat-jawa-welcome-seen", "true");
                }
              }}
              className="w-full px-6 py-3 rounded-lg text-[16px] font-bold font-javanese transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.orange,
                color: COLORS_ADAT_JAWA.white,
              }}
            >
              Tutup
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Thanks Box ala nikahfix pink bubble, dengan teks di atas, dan tombol modal lihat pesan */}
      {showRSVPBox && (
        <div
          id="thanks"
          className="pointer-events-none fixed bottom-0 left-0 w-full z-30 flex flex-col items-center"
        >
          {/* Teks judul di atas */}
          <div className="mb-2 mt-2 w-full flex justify-center pointer-events-auto">
            <div
              className="rounded-xl border border-pink-300 px-5 py-3 shadow"
              style={{
                background: "#FFD6DA",
                color: "#60281B",
                fontFamily: "Lora, serif",
                fontWeight: 600,
                fontSize: "1.16rem",
                letterSpacing: 0.2,
                boxShadow: "0 0px 6px 0 #fec6c669",
              }}
            >
              Ucapan & Doa Untuk Pengantin
            </div>
          </div>
          <div
            ref={thanksBoxRef}
            className="
              thanks-scroll
              flex flex-col-reverse items-start
              rounded-xl bg-white/60 shadow-md border 
              border-pink-200 gap-2 pointer-events-auto
              px-4 py-4
              w-full
              md:max-w-2xl
              max-h-[38vh] 
              overflow-y-auto
            "
            style={{
              marginLeft: "auto",
              marginRight: "auto",
              boxShadow: "0 2px 12px 0 rgba(255,60,60,0.11)",
              backdropFilter: "blur(3px)",
            }}
          >
            {(guest || []).length === 0 && (
              <div className="w-full text-center text-sm text-gray-500 italic">
                Belum ada ucapan masuk.
              </div>
            )}
            {(guest || []).map((item, idx) => (
              <div
                key={idx}
                className="thanks-message text-black text-base sm:text-lg flex items-center bg-[#fff] bg-opacity-90 p-3 rounded-lg border border-pink-300 max-w-full shadow font-lora"
                style={{
                  boxShadow: "0 2px 8px 0 rgba(0,0,0,.04)",
                  wordBreak: "break-word",
                }}
              >
                <div>
                  <div className="font-semibold text-base sm:text-lg text-black bg-[#FEC6C6] border border-slate-900 inline-block px-3 rounded-lg font-lora mb-1">
                    {item.nama}
                  </div>
                  <div className="text-[#333333] text-sm sm:text-base leading-5 break-words py-1">
                    {item.comment}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="w-full flex justify-center gap-2 absolute -top-12 left-0 pointer-events-auto">
            {/* Tambah ucapan */}
            <button
              onClick={() => setOpenModal("rsvp")}
              className="bg-[#FEC6C6] hover:bg-[#efafaf] hover:scale-105 cursor-pointer text-black border border-slate-900 text-base sm:text-lg px-2 py-2 rounded-lg shadow font-lora flex items-center"
              aria-label="Tambah Ucapan"
              type="button"
              style={{ minWidth: 38, minHeight: 38 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus-icon"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
              </svg>
            </button>
            {/* Modal pesan saja */}
            <LihatPesanModalButton guest={guest || []} />
            {/* Scroll to bottom/newest */}
            <button
              onClick={() => {
                if (thanksBoxRef.current)
                  thanksBoxRef.current.scrollTo({
                    top: thanksBoxRef.current.scrollHeight,
                    behavior: "smooth",
                  });
              }}
              className="bg-[#FEC6C6] hover:bg-[#efafaf] hover:scale-105 cursor-pointer text-black border border-slate-900 text-base sm:text-lg px-2 py-2 rounded-lg shadow font-lora flex items-center"
              aria-label="Scroll ke paling bawah"
              type="button"
              style={{ minWidth: 38, minHeight: 38 }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-down-icon"
                viewBox="0 0 24 24"
              >
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>
            {/* Sembunyikan pesan */}
            <button
              onClick={() => setShowRSVPBox(false)}
              className="bg-[#FEC6C6] hover:bg-[#efafaf] hover:scale-105 cursor-pointer text-black border border-slate-900 text-base sm:text-lg px-4 py-2 rounded-lg shadow font-lora"
              type="button"
              style={{ minWidth: 38, minHeight: 38 }}
            >
              Sembunyikan Ucapan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
