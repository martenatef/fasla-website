"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "./language-context";

export const Navigation = () => {
  const { lang, setLang } = useLanguage();

  const links = [
    { href: "/", label: lang === "ar" ? "الرئيسية" : "Home", key: "home" },
    { href: "#about", label: lang === "ar" ? "عن Fasla" : "About Fasla", key: "about" },
    { href: "#founders", label: lang === "ar" ? "فريق العمل" : "Team", key: "founders" },
    { href: "#why", label: lang === "ar" ? "لماذا Fasla؟" : "Why Fasla?", key: "why" },
    { href: "#faq", label: lang === "ar" ? "الأسئلة الشائعة" : "FAQ", key: "faq" },
    { href: "https://www.instagram.com/faslagames", label: "Instagram", key: "instagram", external: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent/80 backdrop-blur-lg border-b border-white/10 py-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="FASLA"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="text-2xl font-bold text-primaryPurple">FASLA</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={link.external ? "nav-link" : "nav-link after:bg-primaryPurple"}
              data-after={link.label}
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => setLang(prev => prev === 'ar' ? 'en' : 'ar')}
            className="ml-4 px-3 py-1 rounded-full bg-primaryPurple text-white hover:bg-opacity-90 transition-all duration-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primaryYellow"
            aria-label={`Toggle language - ${lang === 'ar' ? 'English' : 'العربية'}`}
          >
            {lang === 'ar' ? 'EN' : 'العربية'}
          </button>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden text-primaryPurple font-bold" aria-label="فتح القائمة">
          &#9776;
        </button>
      </div>
    </nav>
  );
};