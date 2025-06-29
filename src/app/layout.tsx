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
      }}
      className="light"
    >
      <body style={{ colorScheme: "light" }}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
