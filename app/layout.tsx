import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas Control Plane",
  description: "Operational dashboard for the Atlas paper-trading platform.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
