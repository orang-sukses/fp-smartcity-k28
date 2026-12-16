import type { Metadata } from "next";
import { Instrument_Serif, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { STalentProvider } from "@/components/STalentProvider";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { Footer } from "@/components/Footer";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "S-Talent AI® | Platform Smart Job Matching & Talent Analytics Kota Semarang",
    template: "%s | S-Talent AI® Semarang",
  },
  description:
    "Platform Smart Economy Kota Semarang berbasis AI (Cosine Similarity & NLP) dan Talent Analytics GIS 16 Kecamatan untuk mengatasi pengangguran terdidik.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F4F8FC] text-[#0f172a] font-sans selection:bg-[#0a74b8] selection:text-white pb-20 md:pb-0"
      >
        <STalentProvider>
          <EditorialNavbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </STalentProvider>
      </body>
    </html>
  );
}
