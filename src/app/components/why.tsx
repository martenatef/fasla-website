"use client";

import React from "react";
import { useLanguage } from "./language-context";

export const WhyFASLA = () => {
  const { lang } = useLanguage();

  const content = {
    ar: {
      title: "ليه القعدة مع Fasla مختلفة؟",
      subtitle: "نمنحكم تجربة ترفيهية تجمع بين الضحك والمنافسة الودية واللحظات التي لا تُنسى مع أصدقائك.",
      cards: [
        {
          title: "اللعب مع الأصدقاء",
          desc: "تحديات ممتعة تجلب أصدقاءك معاَ وتجعل القعدة أكثر حماساَ.",
        },
        {
          title: "ترفيه اجتماعي",
          desc: "تجارب مصممة لتعزيز التفاعل والضحك بين الأصدقاء.",
        },
        {
          title: "لحظات لا تُنسى",
          desc: "كل لحظة مع Fasla تصبح ذكرى تفتكرها طويلاَ.",
        },
      ],
    },
    en: {
      title: "Why is Fasla Different?",
      subtitle: "We provide a fun experience that combines laughter, friendly competition, and unforgettable moments with your friends.",
      cards: [
        {
          title: "Play With Friends",
          desc: "Fun challenges that bring your friends together and make gatherings more exciting.",
        },
        {
          title: "Social Entertainment",
          desc: "Experiences designed to enhance interaction and laughter among friends.",
        },
        {
          title: "Unforgettable Moments",
          desc: "Every moment with Fasla becomes a memory you'll cherish for years.",
        },
      ],
    },
  };

  const c = content[lang];

  return (
    <section className="section bg-deepPurple" id="why">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`mb-4 text-white ${lang === 'ar' ? 'arabic-title' : 'font-bold'}`}>
            {c.title}
          </h2>
          <p className="text-softLilac text-lg max-w-2xl mx-auto">
            {c.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {c.cards.map((card, index) => (
            <div key={index} className="bg-deepPurple rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 mx-auto mb-4 bg-primaryPurple rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {index === 0 && <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-12 0v1zm3-8H6a1 1 0 000 2h12a1 1 0 000-2z"></path>}
                  {index === 1 && <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>}
                  {index === 2 && <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>}
                </svg>
              </div>
              <h3 className="text-primaryYellow text-xl font-bold mb-3">{card.title}</h3>
              <p className="text-softLilac text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};