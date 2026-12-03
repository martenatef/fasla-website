"use client";

import React from "react";
import { useLanguage } from "./language-context";

export const Founders = () => {
  const { lang } = useLanguage();

  const t = lang === "ar"
    ? {
        title: "ورا كل فَصلة.. فيه ناس بدأت الحكاية!",
        subtitle: "FASLA بدأت بفكرة، وبثلاثة أشخاص قرروا يحولوها لتجربة تجمع الصحاب والضحك والمنافسة.",
        founder: "مؤسس",
        coFounder: "مؤسس مشارك",
        about: "صاحب الرؤية والأصل behind فكرة Fasla",
      }
    : {
        title: "Behind Every Fasla... There Are People Who Started the Story!",
        subtitle: "FASLA started as an idea, with three people who decided to turn it into an experience that brings friends together for fun and competition.",
        founder: "Founder",
        coFounder: "Co-Founder",
        about: "The visionary behind the original Fasla idea",
      };

  const founders = [
    {
      name: lang === "ar" ? "مارتن أتف" : "Marten Atef",
      title: t.founder,
      description: t.about,
    },
    {
      name: lang === "ar" ? "عمر أحمد" : "Omar Ahmed",
      title: t.coFounder,
      description: t.about,
    },
    {
      name: lang === "ar" ? "ساما أحمد" : "Sama Ahmed",
      title: t.coFounder,
      description: t.about,
    },
  ];

  return (
    <section className="section" id="founders">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`mb-4 ${lang === 'ar' ? 'arabic-title' : 'font-bold text-primaryPurple'}`}>
            {t.title}
          </h2>
          <p className="text-softLilac text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {founders.map((founder, index) => (
            <div
              key={index}
              className="bg-deepPurple rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-lg group"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primaryPurple flex items-center justify-center group-hover:bg-primaryYellow transition-colors">
                <span className="text-2xl font-bold text-white">
                  {founder.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <h3 className="text-primaryYellow text-2xl font-bold mb-2">{founder.title}</h3>
              <p className="text-softLilac text-base">{founder.name}</p>
              <p className="text-softLilac text-sm mt-4 line-clamp-2">
                {founder.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};