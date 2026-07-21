"use client";
import { Brain, Sparkles, Globe, Zap, Heart, MessageCircle, Film, Shield } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Mood Detection AI",
    description: "Our AI analyzes your natural language to understand exactly how you're feeling and what you need.",
    gradient: "from-brand-500/20 to-purple-500/20",
    iconColor: "text-brand-400",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    description: "Get personalized picks with explanations for why each title matches your taste and mood.",
    gradient: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Globe,
    title: "Global Content",
    description: "Discover 17+ entertainment types from movies and anime to K-Dramas, J-Dramas, and more.",
    gradient: "from-cyan-500/20 to-blue-500/20",
    iconColor: "text-cyan-400",
  },
  {
    icon: MessageCircle,
    title: "AI Chat Assistant",
    description: "Chat naturally with our AI to get recommendations, watch orders, and hidden gems.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: Heart,
    title: "Personalization",
    description: "Save favorites, build watchlists, and get better recommendations over time.",
    gradient: "from-red-500/20 to-pink-500/20",
    iconColor: "text-red-400",
  },
  {
    icon: Film,
    title: "Rich Details",
    description: "Get comprehensive information including cast, ratings, trailers, and AI-generated summaries.",
    gradient: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Lightning-fast responses powered by advanced AI with real-time content analysis.",
    gradient: "from-violet-500/20 to-purple-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: Shield,
    title: "Curated Quality",
    description: "Every recommendation is carefully curated to ensure high quality across all categories.",
    gradient: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm">
            <Zap className="w-4 h-4 text-brand-400" />
            <span className="text-slate-300">Powered by Advanced AI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Why Choose <span className="gradient-text">CineVerse AI</span>?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Experience the future of entertainment discovery with our intelligent recommendation engine.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${feature.gradient} border border-white/5 hover:border-white/15 transition-all duration-500 card-hover`}
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
