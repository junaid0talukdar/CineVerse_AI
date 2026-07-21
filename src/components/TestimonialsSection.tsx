"use client";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Anime Enthusiast",
    avatar: "SC",
    rating: 5,
    text: "CineVerse AI recommended me Steins;Gate when I said I wanted something mind-bending. It's now my favorite anime ever! The AI truly understands what you're looking for.",
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "James Park",
    role: "K-Drama Fan",
    avatar: "JP",
    rating: 5,
    text: "I asked for a romantic K-Drama and got Crash Landing on You. The AI's explanation of why it matched my mood was spot-on. This is the future of entertainment discovery!",
    color: "from-brand-500 to-purple-500",
  },
  {
    name: "Maria Santos",
    role: "Movie Buff",
    avatar: "MS",
    rating: 5,
    text: "The mood detection is incredible. I typed 'I'm feeling stressed' and got the most perfect relaxing movie suggestions. It's like having a personal entertainment curator.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Ahmed Rahman",
    role: "Binge Watcher",
    avatar: "AR",
    rating: 5,
    text: "The chatbot is amazing! I spent an hour just chatting about anime recommendations. It gave me a complete watch order for the Fate series. Absolutely brilliant!",
    color: "from-amber-500 to-orange-500",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            What Users <span className="gradient-text">Say</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Join thousands of entertainment lovers who found their perfect watch with CineVerse AI.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl glass card-hover">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
