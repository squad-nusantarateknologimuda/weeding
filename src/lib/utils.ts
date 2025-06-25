import { badWords } from "@/constans/bad-word";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatName(name: string[]): string {
  return name.length === 0
    ? "Tamu"
    : name
        .map((item, index) => {
          if (item === "dan") return " & ";
          return item + (index < name.length - 1 && item !== "dan" ? "" : "");
        })
        .join("");
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const containsBadWords = (text: string) => {
  const lowercaseText = text.toLowerCase();
  return badWords.some((word) => lowercaseText.includes(word));
};

export const openLink = (link: string) => {
  window.open(link, "_blank");
};

export const addToGoogleCalendar = (
  countDown: string | Date,
  pengantin: string,
  akad: { tanggal: string; waktu: string; lokasi: string },
  resepsi: { tanggal: string; waktu: string; lokasi: string }
) => {
  const eventTitle = `Acara Pernikahan ${pengantin}`;
  const eventDescription = `
    Akad Nikah:
    Tanggal: ${akad.tanggal}
    Waktu: ${akad.waktu}
    Lokasi: ${akad.lokasi}
    
    Resepsi:
    Tanggal: ${resepsi.tanggal} 
    Waktu: ${resepsi.waktu}
    Lokasi: ${resepsi.lokasi}
  `;
  const startDate = new Date(countDown)
    .toISOString()
    .replace(/-|:|\.\d\d\d/g, "");
  const endDate = new Date(new Date(countDown).getTime() + 2 * 60 * 60 * 1000)
    .toISOString()
    .replace(/-|:|\.\d\d\d/g, "");
  const location = akad.lokasi;

  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    eventTitle
  )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
    eventDescription
  )}&location=${encodeURIComponent(location)}`;

  window.open(url, "_blank");
};

export const openGoogleMaps = (lokasi: string) => {
  window.open(lokasi, "_blank");
};

export const parseDetailDate = (dateTimeString: string) => {
  const date = new Date(dateTimeString);

  // Get day name in Indonesian
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const dayName = days[date.getDay()];

  // Get month name in Indonesian
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const monthName = months[date.getMonth()];

  // Format time as HH:mm
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const time = `${hours}:${minutes}`;

  return {
    date: date.getDate().toString().padStart(2, "0"),
    month: (date.getMonth() + 1).toString().padStart(2, "0"),
    monthName,
    year: date.getFullYear().toString(),
    time,
    day: dayName,
  };
};

export const splitParagraphs = (text: string) => {
  const paragraphs = text.split("</p>");
  return paragraphs
    .map((paragraph) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;
      return trimmed.replace("<p>", "");
    })
    .filter(Boolean) as string[];
};
