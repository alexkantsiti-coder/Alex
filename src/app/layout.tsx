import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/layout";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "СМТ-ГРУПП | Поставка промышленного оборудования для нефтегаза и промышленности РФ/ЕАЭС",
  description: "Официальный дистрибьютор промышленного оборудования. Насосы, компрессоры, арматура, УЗК, криогенное и теплообменное оборудование. Доставка по РФ и странам ЕАЭС. Таможенное оформление. Гарантия.",
  keywords: [
    "промышленное оборудование",
    "поставка оборудования",
    "насосы",
    "компрессоры",
    "трубопроводная арматура",
    "нефтегазовое оборудование",
    "ЕАЭС",
    "Казахстан",
    "Беларусь"
  ],
  authors: [{ name: "ООО «СМТ-ГРУПП»" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
