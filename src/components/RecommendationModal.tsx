"use client";
import { X, Star, Play, Bookmark, Heart, Share2, ExternalLink, Sparkles } from "lucide-react";
import type { Recommendation, AIResponse } from "@/lib/ai-engine";

interface Props {
  data: AIResponse | null;
  query: string;
  isLoading: boolean;
  onClose: () => void;
}

export default function RecommendationModal({ data, query, isLoading, onClose }: Props) {
  if (!isLoading && !data) return null;

  const typeColors: Record<string, string> = {
    "Movie": "bg-blue-500/20 text-blue-300",
    "TV Series": "bg-purple-500/20 text-purple-300",
    "Anime": "bg-pink-500/20 text-pink-300",
    "Anime Movie": "bg-rose-500/20 text-rose-300",
    "K-Drama": "bg-emerald-500/20 text-emerald-300",
    "J-Drama": "bg-cyan-500/20 text-cyan-300",
    "C-Drama": "bg-amber-500/20 text-amber-300",
    "Sitcom": "bg-yellow-500/20 text-yellow-300",
    "Documentary": "bg-teal-500/20 text-teal-300",
    "Animated Movie": "bg-violet-500/20 text-violet-300",
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-20 sm:pt-24 px-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl glass-strong rounded-3xl overflow-hidden mb-20 animate-fade-in-up">
        {/* Header */}
        <div className="relative p-6 sm:p-8 border-b border-white/5">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-pink flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Recommendations</h3>
              <p className="text-xs text-slate-400">Powered by CineVerse AI</p>
            </div>
          </div>
          <div className="glass rounded-xl p-3">
            <p className="text-sm text-slate-300"><span className="text-brand-400 font-medium">You asked:</span> &ldquo;{query}&rdquo;</p>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center gap-3">
              <div className="w-8 h-8 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-slate-300">Analyzing your mood & finding matches...</span>
            </div>
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="p-6 sm:p-8">
            {/* Mood Detection */}
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-brand-500/10 to-accent-pink/10 border border-brand-500/20">
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-brand-300">Detected Mood:</span> {data.detectedMood}
              </p>
              <p className="text-sm text-slate-400 mt-1">{data.summary}</p>
            </div>

            {/* Recommendation Cards */}
            <div className="space-y-4">
              {data.recommendations.map((rec: Recommendation, i: number) => (
                <div
                  key={`${rec.title}-${i}`}
                  className="group glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-300"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/30 to-accent-pink/30 flex items-center justify-center text-white font-bold text-sm">
                      #{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors">
                            {rec.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${typeColors[rec.type] || "bg-slate-500/20 text-slate-300"}`}>
                              {rec.type}
                            </span>
                            <span className="text-xs text-slate-500">{rec.genre}</span>
                            <span className="text-xs text-slate-500">• {rec.year}</span>
                            <span className="flex items-center gap-1 text-xs">
                              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                              <span className="text-yellow-300">{rec.rating}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 mt-2">{rec.description}</p>
                      <div className="mt-3 p-3 rounded-lg bg-brand-500/5 border border-brand-500/10">
                        <p className="text-xs text-brand-300">
                          <Sparkles className="w-3 h-3 inline mr-1" />
                          <span className="font-semibold">Why you&apos;ll love it:</span> {rec.whyMatch}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Play className="w-3 h-3" />
                          {rec.streamingPlatform}
                        </span>
                        <div className="flex-1" />
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-brand-400 transition-colors cursor-pointer">
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors cursor-pointer">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Follow-up */}
            <div className="mt-6 p-4 rounded-xl glass text-center">
              <p className="text-sm text-slate-400">{data.followUp}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
