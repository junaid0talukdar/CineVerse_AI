"use client";
import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MoodCards from "@/components/MoodCards";
import ContentRow from "@/components/ContentRow";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturesSection from "@/components/FeaturesSection";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import RecommendationModal from "@/components/RecommendationModal";
import DetailModal from "@/components/DetailModal";
import type { AIResponse } from "@/lib/ai-engine";

interface ContentItem {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average: number;
  vote_count?: number;
  release_date?: string;
  first_air_date?: string;
  overview: string;
  original_language?: string;
  genre_ids?: number[];
  popularity?: number;
}

interface APIResponse {
  results: ContentItem[];
}

export default function HomePage() {
  const [trendingMovies, setTrendingMovies] = useState<ContentItem[]>([]);
  const [popularMovies, setPopularMovies] = useState<ContentItem[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<ContentItem[]>([]);
  const [trendingSeries, setTrendingSeries] = useState<ContentItem[]>([]);
  const [kdramas, setKdramas] = useState<ContentItem[]>([]);
  const [jdramas, setJdramas] = useState<ContentItem[]>([]);
  const [cdramas, setCdramas] = useState<ContentItem[]>([]);
  const [documentaries, setDocumentaries] = useState<ContentItem[]>([]);

  const [recData, setRecData] = useState<AIResponse | null>(null);
  const [recQuery, setRecQuery] = useState("");
  const [recLoading, setRecLoading] = useState(false);
  const [showRecModal, setShowRecModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const fetchContent = useCallback(async () => {
    const fetchers = [
      { url: "/api/movies?category=trending", setter: setTrendingMovies },
      { url: "/api/movies?category=popular", setter: setPopularMovies },
      { url: "/api/movies?category=top_rated", setter: setTopRatedMovies },
      { url: "/api/tv?category=trending", setter: setTrendingSeries },
      { url: "/api/tv?category=kdrama", setter: setKdramas },
      { url: "/api/tv?category=jdrama", setter: setJdramas },
      { url: "/api/tv?category=cdrama", setter: setCdramas },
      { url: "/api/movies?category=documentary", setter: setDocumentaries },
    ];

    for (const f of fetchers) {
      try {
        const res = await fetch(f.url);
        const data: APIResponse = await res.json();
        if (data.results) f.setter(data.results);
      } catch {
        // Use fallback data silently
      }
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const handleSearch = async (query: string) => {
    setRecQuery(query);
    setRecData(null);
    setRecLoading(true);
    setShowRecModal(true);
    setSearchOpen(false);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setRecData(data);
    } catch {
      setRecData({
        recommendations: [],
        summary: "Sorry, something went wrong. Please try again!",
        detectedMood: "Unknown",
        followUp: "Try a different query.",
      });
    } finally {
      setRecLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-dark-500">
      <Navbar onSearchOpen={() => setSearchOpen(true)} />

      <HeroSection onSearch={handleSearch} />

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[55] flex items-start justify-center pt-24 px-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative w-full max-w-2xl animate-fade-in-up">
            <form onSubmit={(e) => {
              e.preventDefault();
              const input = (e.target as HTMLFormElement).querySelector("input");
              if (input?.value.trim()) handleSearch(input.value.trim());
            }}>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 via-accent-pink to-accent-cyan rounded-2xl blur-sm opacity-50" />
                <input
                  type="text"
                  autoFocus
                  placeholder='Ask anything: "I want a funny anime" or "Recommend K-Dramas like Squid Game"'
                  className="relative w-full bg-dark-300 rounded-2xl px-6 py-5 text-white placeholder-slate-500 outline-none text-base border border-white/10"
                />
              </div>
            </form>
            <div className="mt-4 glass rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wider">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Best anime for beginners",
                  "Mind-blowing sci-fi movies",
                  "Romantic K-Dramas",
                  "Psychological thrillers",
                  "Something to watch tonight",
                  "Hidden gem documentaries",
                  "Funny sitcoms",
                  "Emotional anime movies",
                ].map(s => (
                  <button
                    key={s}
                    onClick={() => handleSearch(s)}
                    className="px-3 py-1.5 rounded-lg glass text-xs text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Sections */}
      <div id="movies" className="pt-8">
        <ContentRow
          title="🔥 Trending Today"
          subtitle="What everyone is watching right now"
          items={trendingMovies}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </div>

      <ContentRow
        title="⭐ Top Rated Movies"
        subtitle="The best of the best, rated by millions"
        items={topRatedMovies}
        onItemClick={(item) => setSelectedItem(item)}
      />

      <ContentRow
        title="🎬 Popular Movies"
        subtitle="Must-watch blockbusters and indie gems"
        items={popularMovies}
        onItemClick={(item) => setSelectedItem(item)}
      />

      <div id="series">
        <ContentRow
          title="📺 Trending Series"
          subtitle="Binge-worthy shows everyone's talking about"
          items={trendingSeries}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </div>

      {/* Mood Section */}
      <MoodCards onMoodSelect={handleSearch} />

      <div id="kdrama">
        <ContentRow
          title="🇰🇷 Trending K-Dramas"
          subtitle="The best of Korean entertainment"
          items={kdramas}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </div>

      <div id="jdrama">
        <ContentRow
          title="🇯🇵 Japanese Dramas"
          subtitle="Captivating stories from Japan"
          items={jdramas}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </div>

      <div id="cdrama">
        <ContentRow
          title="🇨🇳 Chinese Dramas"
          subtitle="Epic romance and fantasy from China"
          items={cdramas}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </div>

      <ContentRow
        title="🎥 Popular Documentaries"
        subtitle="Real stories that inspire and educate"
        items={documentaries}
        onItemClick={(item) => setSelectedItem(item)}
      />

      {/* Categories */}
      <CategoryGrid onCategorySelect={handleSearch} />

      {/* Features */}
      <FeaturesSection />

      {/* Stats */}
      <StatsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Chatbot */}
      <ChatBot />

      {/* Recommendation Modal */}
      {showRecModal && (
        <RecommendationModal
          data={recData}
          query={recQuery}
          isLoading={recLoading}
          onClose={() => { setShowRecModal(false); setRecData(null); }}
        />
      )}

      {/* Detail Modal */}
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </main>
  );
}
