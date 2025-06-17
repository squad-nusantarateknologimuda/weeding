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
          return item + (index < name.length - 1 && item !== "dan" ? " " : "");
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
