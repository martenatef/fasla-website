"use client";

import React, { useState } from "react";
import { useLanguage } from "./language-context";

const faqData = {
  ar: [
    {
      question: "إيه هي Fasla؟",
      answer: "Fasla بتجمعك مع أصحابك في تجربة مليانة ضحك وتحديات ومنافسة. هدفنا نخلي كل قعدة ليها حكاية، وكل لحظة مع الشلة تبقى ذكرى متتنسيش.",
    },
    {
      question: "إمتى التطبيق هينزل؟",
      answer: "التطبيق جاي خلال الأسابيع القريبة - تابعونا على Instagram @faslagames للإعلان الرسمي!",
    },
    {
      question: "هل Fasla هتكون متاحة على Android وiOS؟",
      answer: "التطبيق هينزل على جميع المنصات - Android وiOS، والمشى عليه من أول يوم.",
    },
    {
      question: "هل أقدر ألعب مع أصحابي؟",
      answer: "بالتأكيد! الهدف الأساسي للتطبيق هو التفاعل بين الأصدقاء والتحديات المشتركة.",
    },
    {
      question: "إزاي أعرف آخر أخبار Fasla؟",
      answer: "تابعونا على Instagram @faslagames يبقى عندك أخر المستجدات والإعلانات الرسمية.",
    },
  ],
  en: [
    {
      question: "What is Fasla?",
      answer: "Fasla brings you together with your friends in an experience full of laughter, challenges, and competition. Our goal is to make every gathering have its own story, and every moment with your group unforgettable.",
    },
    {
      question: "When will the app be available?",
      answer: "The app is coming within the next few weeks - follow us on Instagram @faslagames for the official announcement!",
    },
    {
      question: "Will Fasla be available on Android and iOS?",
      answer: "The app will be available on all platforms - Android and iOS, and it's available from day one.",
    },
    {
      question: "Can I play with my friends?",
      answer: "Absolutely! The main goal of the app is interaction between friends and shared challenges.",
    },
    {
      question: "How do I know the latest Fasla news?",
      answer: "Follow us on Instagram @faslagames to get the latest updates and official announcements.",
    },
  ],
};

export const FAQ = () => {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = faqData[lang];
  const t = {
    title: lang === "ar" ? "أسئلة شائعة" : "Frequently Asked Questions",
    followQuestion: lang === "ar" ? "لسه عندك سؤال؟ اتصلوا بنا على Instagram." : "Still have a question? Contact us on Instagram.",
  };

  return (
    <section className="section" id="faq">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`mb-4 ${lang === 'ar' ? 'arabic-title' : 'font-bold text-primaryPurple'}`}>
            {t.title}
          </h2>
          <p className="text-softLilac text-lg">
            {t.followQuestion}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => (
            <div key={index} className="bg-deepPurple rounded-2xl p-6 transition-all duration-300 hover:shadow-lg">
              <button
                className="flex items-center justify-between w-full text-left cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <h3 className="text-primaryYellow text-lg font-medium">
                  {item.question}
                </h3>
                <svg
                  className={`w-5 h-5 text-primaryPurple transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M5.59 7.41l-1.41-1.41L10.83 12l-1.41 1.41L5.59 16.41l1.41 1.41L12 11.83l1.41 1.41z"/>
                </svg>
              </button>
              <p className={`mt-3 text-softLilac text-base ${
                openIndex === index ? 'line-clamp-none' : 'line-clamp-3'
              }`}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};