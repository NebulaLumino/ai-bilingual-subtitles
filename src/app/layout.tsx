import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Bilingual Subtitles",
  description: "Create and manage bilingual subtitle workflows",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
