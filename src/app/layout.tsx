"use client";

import { useState, useMemo } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LocaleContext, Locale, TranslationKeys, translations } from "@/lib/i18n";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  const contextValue = useMemo(
    () => ({
      locale,
      setLocale,
      t: translations[locale] as TranslationKeys,
    }),
    [locale]
  );

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <title>PERFORMICE - Digital Agency</title>
        <meta name="description" content="Full-spectrum digital agency engineering outcomes through strategy, creativity, and technology." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-manrope antialiased">
        <LocaleContext.Provider value={contextValue}>
          {/* Grain overlay */}
          <div className="grain-overlay" />

          {/* Background glow effects */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10">
            <Navbar />
            <main className="pt-20 min-h-screen">{children}</main>
            <Footer />
          </div>
        </LocaleContext.Provider>
      </body>
    </html>
  );
}
