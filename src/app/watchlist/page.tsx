"use client";
import { useState, useEffect } from "react";
import { ArrowLeft, Bookmark, Star, Trash2, Film, Tv, Sparkles } from "lucide-react";
import Link from "next/link";

interface WatchlistItem {
  id: number;
  mediaType: string;
  mediaId: string;
  title: string;
  posterUrl: string | null;
  rating: string | null;
  year: string | null;
  createdAt: string;
}

export default function WatchlistPage() {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [favItems, setFavItems] = useState<WatchlistItem[]>([]);
  const [tab, setTab] = useState<"watchlist" | "favorites">("watchlist");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [wRes, fRes] = await Promise.all([
          fetch("/api/watchlist"),
          fetch("/api/favorites"),
        ]);
        const wData = await wRes.json();
        const fData = await fRes.json();
        setItems(wData.items || []);
        setFavItems(fData.items || []);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const removeItem = async (item: WatchlistItem, type: "watchlist" | "favorites") => {
    const endpoint = type === "watchlist" ? "/api/watchlist" : "/api/favorites";
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mediaType: item.mediaType, mediaId: item.mediaId, title: item.title }),
      });
      if (type === "watchlist") {
        setItems(items.filter(i => i.id !== item.id));
      } else {
        setFavItems(favItems.filter(i => i.id !== item.id));
      }
    } catch { /* ignore */ }
  };

  const currentItems = tab === "watchlist" ? items : favItems;

  return (
    <main className="min-h-screen bg-dark-500">
      {/* Header */}
      <div className="glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <Bookmark className="w-6 h-6 text-brand-400" />
                My Collection
              </h1>
              <p className="text-sm text-slate-400">Your saved entertainment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setTab("watchlist")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              tab === "watchlist" ? "bg-brand-500/20 text-brand-300 border border-brand-500/30" : "glass text-slate-400 hover:text-white"
            }`}
          >
            <Bookmark className="w-4 h-4" />
            Watchlist ({items.length})
          </button>
          <button
            onClick={() => setTab("favorites")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              tab === "favorites" ? "bg-red-500/20 text-red-300 border border-red-500/30" : "glass text-slate-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Favorites ({favItems.length})
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="aspect-[2/3] rounded-xl bg-dark-300 shimmer" />
            ))}
          </div>
        ) : currentItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl glass flex items-center justify-center">
              {tab === "watchlist" ? <Bookmark className="w-8 h-8 text-slate-600" /> : <Sparkles className="w-8 h-8 text-slate-600" />}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No {tab === "watchlist" ? "Watchlist" : "Favorites"} Yet
            </h3>
            <p className="text-slate-500 mb-6">Start exploring and save titles you want to watch!</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-accent-pink text-white text-sm font-semibold hover:shadow-lg hover:shadow-brand-500/25 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Discover Content
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {currentItems.map((item) => (
              <div key={item.id} className="group relative">
                <div className="aspect-[2/3] rounded-xl overflow-hidden glass card-hover">
                  {item.posterUrl ? (
                    <img src={item.posterUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-brand-500/40 to-accent-pink/40 flex items-center justify-center p-4">
                      {item.mediaType === "movie" ? <Film className="w-10 h-10 text-white/50" /> : <Tv className="w-10 h-10 text-white/50" />}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <button
                    onClick={() => removeItem(item, tab)}
                    className="absolute top-2 right-2 p-2 rounded-lg bg-black/60 backdrop-blur-sm text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {item.rating && (
                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-white">{item.rating}</span>
                    </div>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-medium text-slate-200 line-clamp-2">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {item.year && <span className="text-xs text-slate-500">{item.year}</span>}
                  <span className="text-xs text-slate-600 capitalize">{item.mediaType}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
