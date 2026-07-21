"use client";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does CineVerse AI understand my mood?",
    answer: "Our AI uses advanced natural language processing to analyze your text input and detect emotional cues, keywords, and contextual meaning. It maps your expression to 19 different mood categories and cross-references them with our comprehensive entertainment database to find the perfect match.",
  },
  {
    question: "What types of entertainment does CineVerse recommend?",
    answer: "We cover 17+ entertainment types including Movies, TV Series, Web Series, Anime, Anime Movies, K-Dramas, J-Dramas, C-Dramas, Thai Dramas, Taiwanese Dramas, Indian Web Series, Sitcoms, Documentaries, Cartoons, Animated Series, Short Films, and International Content.",
  },
  {
    question: "Is CineVerse AI free to use?",
    answer: "Yes! CineVerse AI is completely free. We use free-tier APIs and our own AI recommendation engine to provide you with the best entertainment suggestions without any cost.",
  },
  {
    question: "How accurate are the recommendations?",
    answer: "Our recommendations combine mood analysis, genre matching, content-type detection, and popularity data to provide highly relevant suggestions. The AI explains why each recommendation matches your request, so you can judge for yourself!",
  },
  {
    question: "Can I get anime-specific recommendations?",
    answer: "Absolutely! Our AI is specially trained to recommend anime across all genres, from beginner-friendly titles to hidden gems. You can ask for specific types like shonen, seinen, isekai, romance, or even ask for watch orders.",
  },
  {
    question: "Does the AI chatbot remember my preferences?",
    answer: "The chatbot maintains conversation context during your session, allowing for follow-up questions and refined recommendations. Your search history is also saved to improve future suggestions.",
  },
  {
    question: "What makes CineVerse different from other recommendation platforms?",
    answer: "Unlike traditional platforms that rely on simple genre filters, CineVerse uses AI to understand natural language queries and emotional context. You can literally tell us how you feel, and we'll find the perfect watch for you.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm">
            <HelpCircle className="w-4 h-4 text-brand-400" />
            <span className="text-slate-300">Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
              >
                <span className="text-sm sm:text-base font-medium text-white pr-4">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 animate-fade-in-up">
                  <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
