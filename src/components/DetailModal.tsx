"use client";
import { X, Star, Clock, Calendar, Globe, Bookmark, Heart, Share2, Sparkles, Play, ChevronRight } from "lucide-react";
import { useState } from "react";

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

const genreMap: Record<number, string> = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
  99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
  27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
  10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western",
  10759: "Action & Adventure", 10762: "Kids", 10763: "News", 10764: "Reality",
  10765: "Sci-Fi & Fantasy", 10766: "Soap", 10767: "Talk", 10768: "War & Politics",
};

export default function DetailModal({ item, onClose }: { item: ContentItem | null; onClose: () => void }) {
  const [isFav, setIsFav] = useState(false);
  const [isWatchlist, setIsWatchlist] = useState(false);

  if (!item) return null;

  const title = item.title || item.name || "Unknown";
  const year = (item.release_date || item.first_air_date || "").slice(0, 4);
  const rating = item.vote_average?.toFixed(1);
  const poster = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null;
  const backdrop = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : null;
  const genres = (item.genre_ids || []).map(id => genreMap[id]).filter(Boolean);
  const isMovie = !!item.title;

  const toggleFavorite = async () => {
    try {
      await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mediaType: isMovie ? "movie" : "tv", mediaId: item.id, title, posterUrl: poster, rating, year }),
      });
      setIsFav(!isFav);
    } catch { /* ignore */ }
  };

  const toggleWatchlist = async () => {
    try {
      await fetch("/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mediaType: isMovie ? "movie" : "tv", mediaId: item.id, title, posterUrl: poster, rating, year }),
      });
      setIsWatchlist(!isWatchlist);
    } catch { /* ignore */ }
  };

  const gradients = [
    "from-brand-600/60 to-accent-pink/60",
    "from-accent-cyan/60 to-brand-600/60",
    "from-accent-purple/60 to-accent-pink/60",
  ];
  const gradient = gradients[item.id % gradients.length];

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl my-8 mx-4 glass-strong rounded-3xl overflow-hidden animate-fade-in-up">
        {/* Backdrop */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          {backdrop ? (
            <img src={backdrop} alt={title} className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${gradient}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/50 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="flex items-end gap-5">
              {/* Poster */}
              <div className="shrink-0 w-24 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl hidden sm:block">
                {poster ? (
                  <img src={poster} alt={title} className="w-full h-full object-cover" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                    <Play className="w-8 h-8 text-white/60" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  {year && (
                    <span className="flex items-center gap-1 text-slate-300">
                      <Calendar className="w-3.5 h-3.5" /> {year}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3.5 h-3.5 fill-yellow-400" /> {rating}
                  </span>
                  {item.original_language && (
                    <span className="flex items-center gap-1 text-slate-400">
                      <Globe className="w-3.5 h-3.5" /> {item.original_language.toUpperCase()}
                    </span>
                  )}
                  <span className="text-slate-500">
                    {isMovie ? "Movie" : "TV Series"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleFavorite}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isFav ? "bg-red-500/20 text-red-400 border border-red-500/30" : "glass hover:bg-white/10 text-slate-300"
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-red-400" : ""}`} />
              {isFav ? "Favorited" : "Favorite"}
            </button>
            <button
              onClick={toggleWatchlist}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isWatchlist ? "bg-brand-500/20 text-brand-400 border border-brand-500/30" : "glass hover:bg-white/10 text-slate-300"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isWatchlist ? "fill-brand-400" : ""}`} />
              {isWatchlist ? "In Watchlist" : "Watchlist"}
            </button>
            <button className="p-2.5 rounded-xl glass hover:bg-white/10 text-slate-400 transition-all cursor-pointer">
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Genres */}
          {genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <span key={g} className="px-3 py-1 rounded-lg glass text-xs text-slate-300 font-medium">{g}</span>
              ))}
            </div>
          )}

          {/* Overview */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Overview</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{item.overview || "No overview available."}</p>
          </div>

          {/* AI Summary */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-brand-500/10 to-accent-pink/10 border border-brand-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <h4 className="text-sm font-semibold text-brand-300">AI Insight</h4>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {item.vote_average >= 8
                ? `${title} is critically acclaimed with an exceptional rating of ${rating}. It's a must-watch that stands out in its genre for outstanding storytelling and production quality.`
                : item.vote_average >= 7
                ? `${title} is a solid choice with strong audience reception. It delivers engaging entertainment and is worth adding to your watchlist.`
                : `${title} offers a unique viewing experience. While opinions vary, it has found its audience and brings something different to the table.`
              }
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Popularity", value: item.popularity?.toFixed(0) || "N/A", icon: ChevronRight },
              { label: "Votes", value: item.vote_count?.toLocaleString() || "N/A", icon: Star },
              { label: "Language", value: item.original_language?.toUpperCase() || "N/A", icon: Globe },
              { label: "Type", value: isMovie ? "Movie" : "Series", icon: Play },
            ].map((d) => (
              <div key={d.label} className="p-3 rounded-xl glass text-center">
                <d.icon className="w-4 h-4 text-slate-500 mx-auto mb-1" />
                <div className="text-sm font-semibold text-white">{d.value}</div>
                <div className="text-xs text-slate-500">{d.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
