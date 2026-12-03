"use client";

import React from "react";
import { useLanguage } from "./language-context";

export const About = () => {
  const { lang } = useLanguage();

  const content = {
    ar: {
      title: "إيه هي Fasla؟",
      subtitle: "Fasla بتجمعك مع أصحابك في تجربة مليانة ضحك وتحديات ومنافسة. هدفنا نخلي كل قعدة ليها حكاية، وكل لحظة مع الشلة تبقى ذكرى متتنسيش.",
      card1Title: "تجربة اجتماعية فريدة",
      card1Desc: "تطبيق يجمع الأصدقاء في تحديات ضحك وتنافسات ممتعة تجعل كل قعدة ذكرى لا تُنسى.",
      card2Title: "مناسب لجميع الأعمار",
      card2Desc: "ألعاب وتحديات مصممة لتناسب جميع الفئات العمرية داخل العائلة والشلة.",
    },
    en: {
      title: "What is Fasla?",
      subtitle: "Fasla brings you together with your friends in an experience full of laughter, challenges, and competition. Our goal is to make every gathering have its own story, and every moment with your group unforgettable.",
      card1Title: "Unique Social Experience",
      card1Desc: "An app that brings friends together in fun challenges and competitions, making every gathering an unforgettable memory.",
      card2Title: "For All Ages",
      card2Desc: "Games and challenges designed to suit all age groups within the family and friend group.",
    },
  };

  const c = content[lang];

  return (
    <section className="section" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className={`mb-4 ${lang === 'ar' ? 'arabic-title' : 'font-bold text-primaryPurple'}`}>
            {c.title}
          </h2>
          <p className="text-softLilac text-lg max-w-2xl mx-auto">
            {c.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-deepPurple rounded-2xl p-8 transition-all duration-300 hover:shadow-lg">
            <h3 className="text-primaryYellow text-2xl font-bold mb-4">{c.card1Title}</h3>
            <p className="text-softLilac text-base leading-relaxed">
              {c.card1Desc}
            </p>
          </div>
          <div className="bg-deepPurple rounded-2xl p-8 transition-all duration-300 hover:shadow-lg">
            <h3 className="text-primaryYellow text-2xl font-bold mb-4">{c.card2Title}</h3>
            <p className="text-softLilac text-base leading-relaxed">
              {c.card2Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};