import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Fireflies } from "@/components/ui/fireflies";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "My Portfolio - Professional Web Developer",
  description: "Welcome to my professional portfolio showcasing my projects, awards, and skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="fixed inset-0 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 -z-10" />
        <Fireflies />
        {children}
      </body>
    </html>
  );
}