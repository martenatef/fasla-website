"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "./language-context";

export const Footer = () => {
  const { lang } = useLanguage();

  const t = {
    rights: lang === "ar" ? "© 2026 FASLA. جميع الحقوق محفوظة." : "© 2026 FASLA. All rights reserved.",
    nav: [
      { href: "#home", label: lang === "ar" ? "الرئيسية" : "Home" },
      { href: "#about", label: lang === "ar" ? "عن Fasla" : "About Fasla" },
      { href: "#founders", label: lang === "ar" ? "فريق العمل" : "Team" },
      { href: "#why", label: lang === "ar" ? "لماذا Fasla؟" : "Why Fasla?" },
      { href: "#faq", label: lang === "ar" ? "الأسئلة الشائعة" : "FAQ" },
    ],
  };

  return (
    <footer className="bg-deepPurple py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="FASLA"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-primaryPurple">FASLA</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/faslagames"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primaryYellow transition-colors"
            >
              @faslagames
            </a>
          </div>

          <div className="flex items-center gap-6 text-white/60 text-sm">
            {t.nav.map((item, index) => (
              <a key={index} href={item.href} className="hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-white/50 text-sm">
          <p>{t.rights}</p>
        </div>
      </div>
    </footer>
  );
};