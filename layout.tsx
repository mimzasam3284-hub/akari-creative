import type { Metadata } from "next";
import { Shippori_Mincho, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["500", "600", "800"],
  variable: "--font-shippori",
  display: "swap",
});

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akari Creative | 映像・デザイン制作会社",
  description:
    "Akari Creativeは、映像とデザインでブランドの想いに灯をともす制作会社です。企画から撮影、編集、デザインまでワンストップで対応します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${shippori.variable} ${noto.variable} font-body antialiased`}>
        <Header />
        <main className="pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
