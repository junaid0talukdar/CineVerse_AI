"use client";

const stats = [
  { value: "17+", label: "Content Types", description: "Movies, Anime, K-Drama & more" },
  { value: "19", label: "Mood Categories", description: "From Happy to Mind-blowing" },
  { value: "30+", label: "Genre Filters", description: "Action to Cyberpunk" },
  { value: "∞", label: "Recommendations", description: "AI-powered suggestions" },
];

export default function StatsSection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 sm:p-8 rounded-2xl glass card-hover">
              <div className="text-3xl sm:text-4xl md:text-5xl font-black gradient-text mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {stat.value}
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mb-1">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
