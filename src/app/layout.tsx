import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Imran Kabir — Frontend Developer",
  description:
    "Portfolio of Imran Kabir, a Frontend Developer building modern web experiences.",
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