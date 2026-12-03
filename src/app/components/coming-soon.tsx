"use client";

import React from "react";
import { useLanguage } from "./language-context";

export const ComingSoon = () => {
  const { lang } = useLanguage();

  const content = {
    ar: {
      title: "جاهزين للفَصة؟",
      subtitle: "Fasla جاية.. حضّر شلتك واستنوا المفاجأة!",
      primaryBtn: "تابعنا للأحداث الكبيرة",
      instagram: "Instagram",
    },
    en: {
      title: "Ready for Fasla?",
      subtitle: "Fasla is coming... Gather your squad and wait for the surprise!",
      primaryBtn: "Follow for Big News",
      instagram: "Instagram",
    },
  };

  const c = content[lang];

  return (
    <section className="section" id="coming-soon">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative py-20 md:py-32 bg-deepPurple overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primaryPurple to-transparent opacity-30"></div>

          <div className="relative max-w-3xl mx-auto text-center">
            <h2 className={`mb-6 ${lang === 'ar' ? 'arabic-title text-4xl md:text-5xl lg:text-6xl text-primaryYellow' : 'text-4xl md:text-5xl lg:text-6xl font-bold text-primaryYellow'}`}>
              {c.title}
            </h2>
            <p className="text-softLilac text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              {c.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://www.instagram.com/faslagames" className="btn-primary" target="_blank" rel="noopener noreferrer">{c.primaryBtn}</a>
              <a
                href="https://www.instagram.com/faslagames"
                className="btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};