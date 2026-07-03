import type { Metadata, Viewport } from "next";
import { Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://orken-clinic.example"),
  title: "Медицинский центр «Оркен» в Алматы: диагностика и лечение",
  description:
    "Многопрофильная клиника в Алматы: кардиология, неврология, эндокринология, экспертная диагностика и check-up программы. Приём ежедневно с 08:00 до 20:00.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Медицинский центр «Оркен» в Алматы",
    description:
      "Экспертная диагностика, врачи с подтверждённой практикой и планы лечения без лишних назначений.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1110" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-accent"
        >
          Перейти к содержанию
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
