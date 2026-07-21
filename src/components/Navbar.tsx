"use client";
import { useState, useEffect } from "react";
import { Search, Menu, X, Sparkles, Film, Tv, Heart, BookmarkPlus } from "lucide-react";
import Link from "next/link";

export default function Navbar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-strong shadow-2xl shadow-black/30" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-pink flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-brand-500 to-accent-pink rounded-xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                CineVerse
              </span>
              <span className="text-[10px] sm:text-xs text-brand-400 ml-1 font-semibold">AI</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: "Movies", icon: Film, href: "#movies" },
              { label: "Series", icon: Tv, href: "#series" },
              { label: "Anime", icon: Sparkles, href: "#anime" },
              { label: "K-Drama", icon: Heart, href: "#kdrama" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={onSearchOpen}
              className="flex items-center gap-2 px-3 py-2 sm:px-4 rounded-full glass text-sm text-slate-300 hover:text-white hover:border-brand-500/50 transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search with AI...</span>
            </button>
            <Link
              href="/watchlist"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <BookmarkPlus className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass-strong border-t border-white/5 animate-fade-in-up">
          <div className="px-4 py-3 space-y-1">
            {["Movies", "Series", "Anime", "K-Drama", "J-Drama", "C-Drama", "Documentaries"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace("-", "")}`}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-all"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
