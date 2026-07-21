"use client";
import { useState } from "react";
import { Sparkles, ArrowRight, Zap, Brain, Globe } from "lucide-react";

export default function HeroSection({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState("");

  const suggestions = [
    "I'm feeling sad, suggest something uplifting",
    "Recommend a mind-blowing sci-fi movie",
    "I want something like Breaking Bad",
    "Suggest a romantic Korean drama",
    "Recommend beginner-friendly anime",
    "I need a thriller for tonight",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-500 via-dark-400 to-dark-500" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-pink/8 rounded-full blur-[120px]" style={{ animation: "float 4s ease-in-out infinite reverse" }} />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-[100px]" style={{ animation: "float 5s ease-in-out infinite" }} />
        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="text-slate-300">UU INNOVATEX 2026 — AI Innovation Showcase</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <span className="text-white">Discover Your Next</span>
          <br />
          <span className="gradient-text">Perfect Watch</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          AI-powered entertainment recommendations for movies, anime, K-Dramas, and more.
          Just tell us your mood — we&apos;ll find the perfect match.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-8">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 via-accent-pink to-accent-cyan rounded-2xl blur-sm opacity-30 group-hover:opacity-60 transition-opacity" />
            <div className="relative flex items-center glass rounded-2xl overflow-hidden">
              <Sparkles className="w-5 h-5 text-brand-400 ml-5 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Try: "I want something like Inception" or "I feel lonely"'
                className="flex-1 bg-transparent px-4 py-4 sm:py-5 text-white placeholder-slate-500 outline-none text-sm sm:text-base"
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 m-2 bg-gradient-to-r from-brand-500 to-accent-pink rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/25 transition-all cursor-pointer"
              >
                <span className="hidden sm:inline">Ask AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>

        {/* Suggestions */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 max-w-2xl mx-auto">
          {suggestions.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={() => onSearch(s)}
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm text-slate-400 glass hover:text-white hover:border-brand-500/30 transition-all cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { icon: Brain, label: "AI-Powered", value: "Smart Recs" },
            { icon: Globe, label: "Content Types", value: "17+" },
            { icon: Zap, label: "Mood Analysis", value: "19 Moods" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-pink/20 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-brand-400" />
              </div>
              <div className="text-sm font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-brand-400" />
        </div>
      </div>
    </section>
  );
}
