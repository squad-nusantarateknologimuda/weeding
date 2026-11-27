import React from "react";

type FontType =
  | "nikahfix"
  | "nikahfix-2"
  | "newsreader"
  | "blacksword"
  | "royalexquisite"
  | "javanese"
  | "photograph"
  | "sans-pro"
  | "ghost"
  | "singlet"
  | "times"
  | "britany"
  | "wallyoz"
  | "bebas-neue"
  | "libre"
  | "schib"
  | "minnion"
  | "abe"
  | "paradise"
  | "concept"
  | "sfpro";

interface TextProps {
  children: React.ReactNode;
  className?: string;
  size?: number;
  color?: string;
  font?: FontType;
  style?: React.CSSProperties;
}

export default function Text({
  children,
  className = "",
  size = 14,
  color,
  font = "newsreader",
  style,
}: TextProps) {
  return (
    <p
      className={`font-${font} ${className}`}
      style={{
        fontSize: `${size}px`,
        ...(color && { color }),
        ...style,
      }}
    >
      {children}
    </p>
  );
}
