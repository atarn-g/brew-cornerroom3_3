import {
  Cormorant_Garamond,
  Geist,
  Geist_Mono,
  Noto_Sans_Thai,
  Noto_Serif_Thai,
} from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const notoSerifThai = Noto_Serif_Thai({
  variable: "--font-noto-serif-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Atarn cafee",
  description: "ร้านกาแฟสมมติสำหรับฝึกทำเว็บ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} ${notoSerifThai.variable} ${notoSansThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-brand-900">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer
          id="contact"
          className="border-t border-brand-700/60 bg-brand-950 py-10 text-center text-sm text-brand-100"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-serif text-lg tracking-wider text-brand-50">
              Atarn cafee
            </p>
            <div className="mx-auto my-4 h-px w-16 bg-brand-500/50" />
            <p className="text-brand-200/90">เอธาร เกษทอง 245-1</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
