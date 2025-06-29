import { Toaster } from "react-hot-toast";
import "./globals.css";

import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      style={{
        colorScheme: "light",
        forcedColorAdjust: "none",
        // Prevent browser color scheme overrides
        // For Samsung, Safari, Chrome, Firefox, Edge, etc.
      }}
      // Also add class to force light mode in Tailwind and fallback
      data-theme="light"
      suppressHydrationWarning
      className="light"
    >
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
