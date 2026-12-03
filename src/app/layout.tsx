"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./components/language-context";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { lang } = useLanguage();

  return (
    <html
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      suppressHydrationWarning
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Alexandria:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-darkBackground text-white min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
