"use client";
import { Sparkles, Code2, Mail, Globe, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-600/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-pink flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                CineVerse AI
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              AI-powered entertainment recommendations for movies, anime, K-Dramas, and 17+ content types. Built for UU INNOVATEX 2026.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Code2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Discover</h4>
            <ul className="space-y-2.5">
              {["Movies", "TV Series", "Anime", "K-Dramas", "J-Dramas", "Documentaries"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">AI Features</h4>
            <ul className="space-y-2.5">
              {["Mood Analysis", "Smart Search", "AI Chatbot", "Personalized Picks", "Hidden Gems", "Watch Orders"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Project</h4>
            <ul className="space-y-2.5">
              {["About", "Tech Stack", "API Documentation", "Deployment", "Contributing", "License"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for UU INNOVATEX 2026 — Idea, Research & AI Showcase
          </p>
          <p className="text-xs text-slate-500">
            © 2026 CineVerse AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
