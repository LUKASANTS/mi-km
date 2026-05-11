import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniPlayer from "@/components/MiniPlayer";
import { PlayerProvider } from "@/lib/usePlayer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ministério Internacional Kerigma",
  description:
    "MI-KM — Ministério Internacional Kerigma. Acolhimento, fé e comunidade. Cultos, devocional, rádio ao vivo e ministérios.",
  icons: {
    icon: "/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans bg-kerigma-paper text-kerigma-ink min-h-screen flex flex-col">
        <PlayerProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <MiniPlayer />
        </PlayerProvider>
      </body>
    </html>
  );
}
