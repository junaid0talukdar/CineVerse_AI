"use client";

const categories = [
  { name: "Action", emoji: "💥", color: "from-red-500/20 to-orange-500/20" },
  { name: "Adventure", emoji: "🗺️", color: "from-amber-500/20 to-yellow-500/20" },
  { name: "Animation", emoji: "🎨", color: "from-pink-500/20 to-purple-500/20" },
  { name: "Comedy", emoji: "😂", color: "from-yellow-400/20 to-amber-400/20" },
  { name: "Crime", emoji: "🔍", color: "from-slate-500/20 to-gray-600/20" },
  { name: "Drama", emoji: "🎭", color: "from-blue-500/20 to-indigo-500/20" },
  { name: "Fantasy", emoji: "🧙", color: "from-purple-500/20 to-violet-500/20" },
  { name: "Horror", emoji: "👻", color: "from-gray-700/20 to-red-900/20" },
  { name: "Mystery", emoji: "🕵️", color: "from-indigo-500/20 to-blue-600/20" },
  { name: "Romance", emoji: "💕", color: "from-pink-400/20 to-rose-400/20" },
  { name: "Sci-Fi", emoji: "🚀", color: "from-cyan-500/20 to-blue-500/20" },
  { name: "Thriller", emoji: "😱", color: "from-red-600/20 to-purple-600/20" },
  { name: "Supernatural", emoji: "👁️", color: "from-violet-600/20 to-indigo-600/20" },
  { name: "Slice of Life", emoji: "🌸", color: "from-pink-300/20 to-rose-300/20" },
  { name: "Sports", emoji: "⚽", color: "from-green-500/20 to-emerald-500/20" },
  { name: "Psychological", emoji: "🧠", color: "from-purple-700/20 to-gray-700/20" },
  { name: "Time Travel", emoji: "⏳", color: "from-blue-400/20 to-cyan-400/20" },
  { name: "Cyberpunk", emoji: "🤖", color: "from-cyan-600/20 to-purple-600/20" },
  { name: "War", emoji: "⚔️", color: "from-gray-600/20 to-red-700/20" },
  { name: "Music", emoji: "🎵", color: "from-violet-400/20 to-pink-400/20" },
  { name: "Family", emoji: "👨‍👩‍👧‍👦", color: "from-green-400/20 to-teal-400/20" },
  { name: "Detective", emoji: "🔎", color: "from-amber-600/20 to-yellow-700/20" },
  { name: "Medical", emoji: "🏥", color: "from-teal-500/20 to-cyan-500/20" },
  { name: "Post-Apocalyptic", emoji: "☢️", color: "from-orange-700/20 to-gray-700/20" },
];

export default function CategoryGrid({ onCategorySelect }: { onCategorySelect: (query: string) => void }) {
  return (
    <section className="py-16 sm:py-24 px-4" id="categories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Browse by <span className="gradient-text">Genre</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Explore curated recommendations across 30+ entertainment genres.
          </p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onCategorySelect(`Recommend the best ${cat.name.toLowerCase()} content`)}
              className={`group flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-br ${cat.color} border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer card-hover`}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
              <span className="text-xs text-slate-300 group-hover:text-white font-medium text-center">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
