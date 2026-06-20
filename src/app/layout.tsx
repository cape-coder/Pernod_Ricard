import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import AgeGate from "@/components/AgeGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pernod Ricard India — Creators of Conviviality",
  description:
    "Official corporate portal of Pernod Ricard India. Building a convivial, responsible and future-ready company that India is proud to be part of.",
  metadataBase: new URL("https://www.pernod-ricard.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-hague-grey font-sans">
        <LenisProvider>
          <AgeGate />
          <Header />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}


