"use client";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface ContentItem {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  overview: string;
}

function PosterCard({ item, onClick }: { item: ContentItem; onClick: () => void }) {
  const title = item.title || item.name || "Unknown";
  const year = (item.release_date || item.first_air_date || "").slice(0, 4);
  const rating = item.vote_average?.toFixed(1) || "N/A";
  const poster = item.poster_path
    ? `https://image.tmdb.org/t/p/w342${item.poster_path}`
    : null;

  const gradients = [
    "from-brand-600/80 to-accent-pink/80",
    "from-accent-cyan/80 to-brand-600/80",
    "from-accent-purple/80 to-accent-pink/80",
    "from-accent-emerald/80 to-accent-cyan/80",
    "from-accent-amber/80 to-accent-red/80",
  ];
  const gradient = gradients[item.id % gradients.length];

  return (
    <button
      onClick={onClick}
      className="shrink-0 w-[160px] sm:w-[180px] group cursor-pointer text-left"
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3 card-hover">
        {poster ? (
          <img
            src={poster}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center p-4`}>
            <span className="text-white text-center text-sm font-semibold leading-tight">{title}</span>
          </div>
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Rating badge */}
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-white font-medium">{rating}</span>
        </div>
        {/* Hover info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-xs text-slate-300 line-clamp-2">{item.overview}</p>
        </div>
      </div>
      <h3 className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors line-clamp-2 leading-tight">
        {title}
      </h3>
      {year && <p className="text-xs text-slate-500 mt-1">{year}</p>}
    </button>
  );
}

interface ContentRowProps {
  title: string;
  subtitle?: string;
  items: ContentItem[];
  accentColor?: string;
  onItemClick?: (item: ContentItem) => void;
}

export default function ContentRow({ title, subtitle, items, accentColor = "brand-400", onItemClick }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = dir === "left" ? -600 : 600;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (!items || items.length === 0) return null;

  return (
    <section className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className={`text-xl sm:text-2xl font-bold text-white`} style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {title}
            </h2>
            {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-lg glass hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-lg glass hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar pb-4"
        >
          {items.map((item) => (
            <PosterCard
              key={item.id}
              item={item}
              onClick={() => onItemClick?.(item)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
