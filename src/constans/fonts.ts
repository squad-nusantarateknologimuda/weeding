import localFont from "next/font/local";

export const FONT_NIKAHFIX = localFont({
  src: [
    {
      path: "../../public/assets/fonts/nikahfix/SFPRODISPLAYREGULAR.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/nikahfix/SFPRODISPLAYMEDIUM.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/nikahfix/SFPRODISPLAYBOLD.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-nikahfix",
  display: "swap",
});

export const FONT_NIKAHFIX_2 = localFont({
  src: [
    {
      path: "../../public/assets/fonts/nikahfix/PhotographSignature.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-nikahfix-2",
  display: "swap",
});
