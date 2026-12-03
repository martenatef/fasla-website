"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "./language-context";

export const Hero = () => {
  const { lang } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const content = {
    ar: {
      title: "القعدة محتاجة فَصلة!",
      subtitle: "مش مجرد تطبيق.. دي بداية ضحك ومنافسة وحكايات هتفضلوا تفتكروها.",
      primaryBtn: "اعرف أكتر عن Fasla",
      secondaryBtn: "تابعنا على Instagram",
    },
    en: {
      title: "Your gathering needs a game!",
      subtitle: "It's more than an app - it's the start of laughter, competition, and unforgettable stories.",
      primaryBtn: "About Fasla",
      secondaryBtn: "Follow Us on Instagram",
    },
  };

  const currentContent = content[lang];

  return (
    <section className="relative min-h-screen bg-darkBackground overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primaryPurple opacity-20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primaryYellow opacity-15 rounded-full blur-3xl animate-float2"></div>
        <div className="absolute top-1/2 right-1/2 w-64 h-64 bg-deepPurple opacity-30 rounded-full blur-3xl animate-float3"></div>
      </div>

      <div className={`relative max-w-7xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center ${mounted ? 'fade-in-up' : ''}`}>
        <h1 className={`mb-6 text-5xl md:text-6xl lg:text-7xl leading-tight ${
          lang === 'ar' ? 'arabic-title' : 'font-bold text-primaryPurple'
        }`}>
          {currentContent.title}
        </h1>
        <p className="text-softLilac text-lg md:text-xl mb-10 max-w-2xl">
          {currentContent.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#about" className="btn-primary">{currentContent.primaryBtn}</a>
          <a href="https://www.instagram.com/faslagames" className="btn-secondary" target="_blank" rel="noopener noreferrer">{currentContent.secondaryBtn}</a>
        </div>
      </div>
    </section>
  );
};