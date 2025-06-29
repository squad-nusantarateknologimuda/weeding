import "../globals.css";

// ** Import Constants
import {
  FONT_NIKAHFIX,
  FONT_NIKAHFIX_2,
  FONT_NEWSREADER,
  FONT_BLACKSWORD,
  FONT_ROYALEXQUISITE,
  FONT_JAVANESE,
  FONT_PHOTOGRAPH,
  FONT_SANSPRO,
  FONT_GHOST,
  FONT_SINGLET,
  FONT_TIMES,
  FONT_BRITANY,
  FONT_WALLYOZ,
  FONT_BEBAS_NEUE,
  FONT_LIBRE,
  FONT_SCHIB,
  FONT_MINNION,
  FONT_ABE,
  FONT_PARADISE,
  FONT_CONCEPT,
  FONT_SFPRO,
} from "@/constans/fonts";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    FONT_NIKAHFIX.variable,
    FONT_NIKAHFIX_2.variable,
    FONT_NEWSREADER.variable,
    FONT_BLACKSWORD.variable,
    FONT_ROYALEXQUISITE.variable,
    FONT_JAVANESE.variable,
    FONT_PHOTOGRAPH.variable,
    FONT_SANSPRO.variable,
    FONT_GHOST.variable,
    FONT_SINGLET.variable,
    FONT_TIMES.variable,
    FONT_BRITANY.variable,
    FONT_WALLYOZ.variable,
    FONT_BEBAS_NEUE.variable,
    FONT_LIBRE.variable,
    FONT_SCHIB.variable,
    FONT_MINNION.variable,
    FONT_ABE.variable,
    FONT_PARADISE.variable,
    FONT_CONCEPT.variable,
    FONT_SFPRO.variable,
  ].join(" ");

  return (
    <main
      className={fontClasses}
      style={{
        colorScheme: "light",
        forcedColorAdjust: "none",
        // Prevent browser color scheme overrides
        // For Samsung, Safari, Chrome, Firefox, Edge, etc.
      }}
      // Also add class to force light mode in Tailwind and fallback
      data-theme="light"
      suppressHydrationWarning
    >
      {children}
      <style jsx global>{`
        html,
        body,
        main {
          background: #fff !important;
          color: #222 !important;
          color-scheme: light !important;
          -webkit-text-fill-color: #222 !important;
          -webkit-background-color: #fff !important;
          forced-color-adjust: none !important;
        }
        @media (prefers-color-scheme: dark) {
          html,
          body,
          main {
            background: #fff !important;
            color: #222 !important;
            color-scheme: light !important;
            -webkit-text-fill-color: #222 !important;
            -webkit-background-color: #fff !important;
            forced-color-adjust: none !important;
          }
        }
      `}</style>
    </main>
  );
}
