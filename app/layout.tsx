import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PERTAMA TEKNOLOGI INDONESIA",
  description:
    "Pertama Teknologi Indonesia menyediakan solusi integrasi sistem, implementasi teknologi, dan dukungan talenta IT untuk kebutuhan bisnis modern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
