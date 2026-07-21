"use client";

const moods = [
  { name: "Happy", emoji: "😊", gradient: "from-yellow-400 to-orange-400", query: "I'm feeling happy, suggest something fun and uplifting" },
  { name: "Sad", emoji: "😢", gradient: "from-blue-400 to-blue-600", query: "I'm feeling sad, suggest something comforting" },
  { name: "Romantic", emoji: "💕", gradient: "from-pink-400 to-rose-500", query: "I'm in a romantic mood" },
  { name: "Funny", emoji: "😂", gradient: "from-amber-400 to-yellow-500", query: "I want something really funny" },
  { name: "Excited", emoji: "⚡", gradient: "from-orange-400 to-red-500", query: "I'm feeling excited, suggest something thrilling" },
  { name: "Scary", emoji: "👻", gradient: "from-purple-600 to-gray-800", query: "I want something scary and terrifying" },
  { name: "Mind-blowing", emoji: "🤯", gradient: "from-violet-500 to-purple-700", query: "Recommend something mind-blowing" },
  { name: "Relaxing", emoji: "🌿", gradient: "from-emerald-400 to-teal-500", query: "I want something relaxing and calm" },
  { name: "Motivational", emoji: "💪", gradient: "from-red-400 to-orange-500", query: "I need something motivational and inspiring" },
  { name: "Emotional", emoji: "🥺", gradient: "from-sky-400 to-blue-500", query: "I want something deeply emotional" },
  { name: "Thought-provoking", emoji: "🧠", gradient: "from-indigo-400 to-violet-500", query: "Suggest something thought-provoking" },
  { name: "Family Time", emoji: "👨‍👩‍👧‍👦", gradient: "from-green-400 to-emerald-500", query: "Suggest family-friendly content for all ages" },
  { name: "Weekend Chill", emoji: "🍿", gradient: "from-amber-400 to-orange-400", query: "Recommend something binge-worthy for the weekend" },
  { name: "Late Night", emoji: "🌙", gradient: "from-slate-600 to-indigo-800", query: "I need a late night watch" },
  { name: "Rainy Day", emoji: "☔", gradient: "from-cyan-400 to-blue-500", query: "Suggest something cozy for a rainy day" },
  { name: "Party", emoji: "🎉", gradient: "from-pink-500 to-yellow-400", query: "Recommend something fun for a party or group" },
  { name: "Lonely", emoji: "🫂", gradient: "from-slate-400 to-blue-700", query: "I'm feeling lonely, suggest something warm" },
  { name: "Stressed", emoji: "🧘", gradient: "from-teal-400 to-cyan-500", query: "I'm stressed, suggest something to help me relax" },
  { name: "Inspired", emoji: "✨", gradient: "from-yellow-300 to-amber-500", query: "I want something creative and inspiring" },
];

export default function MoodCards({ onMoodSelect }: { onMoodSelect: (query: string) => void }) {
  return (
    <section className="py-16 sm:py-24 px-4" id="moods">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            How Are You <span className="gradient-text">Feeling?</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Select your mood and let our AI find the perfect entertainment match for you.
          </p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-4">
          {moods.map((mood) => (
            <button
              key={mood.name}
              onClick={() => onMoodSelect(mood.query)}
              className="group relative flex flex-col items-center gap-2 p-4 sm:p-5 rounded-2xl glass hover:bg-white/10 transition-all duration-300 cursor-pointer card-hover"
            >
              <div className={`text-3xl sm:text-4xl mb-1 transform group-hover:scale-125 transition-transform duration-300`}>
                {mood.emoji}
              </div>
              <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white transition-colors font-medium text-center leading-tight">
                {mood.name}
              </span>
              <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
