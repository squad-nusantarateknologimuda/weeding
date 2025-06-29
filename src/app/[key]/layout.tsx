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
      style={{
        colorScheme: "light",
      }}
      className={fontClasses}
    >
      {children}
    </main>
  );
}
