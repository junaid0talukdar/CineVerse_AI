// AI Recommendation Engine - Smart recommendation system 
// Uses Google Gemini API when available, falls back to sophisticated local engine

const GEMINI_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";

interface Recommendation {
  title: string;
  type: string;
  genre: string;
  year: string;
  rating: string;
  description: string;
  whyMatch: string;
  mood: string;
  streamingPlatform: string;
}

interface AIResponse {
  recommendations: Recommendation[];
  summary: string;
  detectedMood: string;
  followUp: string;
}

const moodKeywords: Record<string, string[]> = {
  happy: ["happy", "joy", "cheerful", "upbeat", "fun", "light", "feel good", "good mood", "celebrate"],
  sad: ["sad", "cry", "emotional", "heartbreak", "melancholy", "grief", "depressed", "down", "blue"],
  romantic: ["romantic", "love", "romance", "date night", "couple", "relationship", "sweet"],
  funny: ["funny", "comedy", "laugh", "hilarious", "humor", "witty", "amusing", "silly"],
  excited: ["excited", "thrilling", "adrenaline", "action", "adventure", "intense", "epic"],
  scary: ["scary", "horror", "terrifying", "creepy", "spooky", "nightmare", "fear", "dark"],
  "mind-blowing": ["mind-blowing", "mind bending", "twist", "complex", "cerebral", "clever", "puzzle", "mindblow"],
  relaxing: ["relaxing", "calm", "peaceful", "chill", "soothing", "gentle", "mellow", "cozy"],
  motivational: ["motivational", "inspiring", "inspirational", "uplifting", "empowering", "success", "achieve"],
  emotional: ["emotional", "touching", "moving", "profound", "deep", "heartfelt", "sentimental"],
  "thought-provoking": ["thought-provoking", "philosophical", "deep meaning", "existential", "intellectual"],
  "family-time": ["family", "kids", "children", "together", "all ages", "family friendly"],
  "weekend-chill": ["weekend", "binge", "marathon", "lazy", "chill weekend", "binge-worthy"],
  "late-night": ["late night", "midnight", "insomnia", "can't sleep", "night owl"],
  "rainy-day": ["rainy", "rain", "cozy", "warm", "comfort", "blanket"],
  party: ["party", "group", "friends", "social", "gathering", "hangout"],
  lonely: ["lonely", "alone", "solitude", "isolated", "single"],
  stressed: ["stressed", "anxious", "overwhelmed", "need escape", "destress"],
  inspired: ["inspired", "creative", "artistic", "innovative", "visionary"],
};

const genreKeywords: Record<string, string[]> = {
  action: ["action", "fight", "battle", "explosion", "combat", "martial arts"],
  adventure: ["adventure", "quest", "journey", "explore", "expedition"],
  animation: ["animation", "animated", "cartoon", "pixar", "disney"],
  comedy: ["comedy", "funny", "laugh", "humor", "sitcom"],
  crime: ["crime", "criminal", "heist", "gangster", "mafia", "detective"],
  drama: ["drama", "dramatic", "serious", "intense"],
  fantasy: ["fantasy", "magic", "mythical", "wizard", "dragon", "elf"],
  horror: ["horror", "scary", "terrifying", "ghost", "zombie", "monster"],
  mystery: ["mystery", "mysterious", "whodunit", "detective", "suspense"],
  romance: ["romance", "love story", "romantic", "love"],
  "sci-fi": ["sci-fi", "science fiction", "space", "future", "technology", "cyberpunk", "dystopia"],
  thriller: ["thriller", "suspense", "tense", "psychological", "gripping"],
  anime: ["anime", "manga", "japanese animation", "otaku"],
  kdrama: ["kdrama", "k-drama", "korean", "korean drama"],
  jdrama: ["jdrama", "j-drama", "japanese", "japanese drama"],
  cdrama: ["cdrama", "c-drama", "chinese", "chinese drama"],
  documentary: ["documentary", "doc", "real story", "true", "non-fiction", "educational"],
  "slice-of-life": ["slice of life", "everyday", "mundane", "daily life"],
  supernatural: ["supernatural", "paranormal", "otherworldly", "spirits"],
  sports: ["sports", "athletic", "competition", "tournament", "game"],
};

const recommendationDB: Record<string, Recommendation[]> = {
  happy: [
    { title: "The Grand Budapest Hotel", type: "Movie", genre: "Comedy/Adventure", year: "2014", rating: "8.1", description: "A quirky concierge and his protégé navigate a stolen painting mystery in a famous European hotel.", whyMatch: "Its whimsical storytelling and vibrant visuals are guaranteed to lift your spirits!", mood: "Happy", streamingPlatform: "Disney+" },
    { title: "Ted Lasso", type: "TV Series", genre: "Comedy/Sport", year: "2020", rating: "8.8", description: "An American football coach moves to London to manage a soccer team despite having no experience.", whyMatch: "The most heartwarming and optimistic show that will make you believe in kindness.", mood: "Happy", streamingPlatform: "Apple TV+" },
    { title: "Soul", type: "Animated Movie", genre: "Animation/Comedy", year: "2020", rating: "8.1", description: "A middle-school band teacher discovers the meaning of life through a cosmic adventure.", whyMatch: "Pixar's most uplifting film about finding joy in everyday moments.", mood: "Happy", streamingPlatform: "Disney+" },
    { title: "Spy x Family", type: "Anime", genre: "Comedy/Action", year: "2022", rating: "8.6", description: "A spy forms a fake family with a telepathic girl and an assassin for a critical mission.", whyMatch: "Adorable, funny, and heartwarming—perfect for a happy mood boost!", mood: "Happy", streamingPlatform: "Crunchyroll" },
    { title: "Extraordinary Attorney Woo", type: "K-Drama", genre: "Legal/Comedy", year: "2022", rating: "8.7", description: "A brilliant autistic attorney navigates the legal world and personal relationships.", whyMatch: "Wholesome, inspiring, and filled with moments that make you smile.", mood: "Happy", streamingPlatform: "Netflix" },
  ],
  sad: [
    { title: "Eternal Sunshine of the Spotless Mind", type: "Movie", genre: "Romance/Sci-Fi", year: "2004", rating: "8.3", description: "A couple undergoes a procedure to erase memories of each other after a painful breakup.", whyMatch: "When you're sad, this film helps you process emotions through its beautiful melancholy.", mood: "Sad", streamingPlatform: "Peacock" },
    { title: "Your Lie in April", type: "Anime", genre: "Drama/Music", year: "2014", rating: "8.6", description: "A piano prodigy who lost his ability to play meets a free-spirited violinist.", whyMatch: "A cathartic emotional journey that validates your feelings through music and beauty.", mood: "Sad", streamingPlatform: "Crunchyroll" },
    { title: "My Mister", type: "K-Drama", genre: "Drama", year: "2018", rating: "9.1", description: "A middle-aged man and a young woman find healing through their unexpected connection.", whyMatch: "A deeply moving story about pain, empathy, and the quiet courage of everyday life.", mood: "Sad", streamingPlatform: "Netflix" },
    { title: "Grave of the Fireflies", type: "Anime Movie", genre: "War/Drama", year: "1988", rating: "8.5", description: "Two siblings struggle to survive in the final months of WWII Japan.", whyMatch: "One of cinema's most powerful anti-war statements that honors deep emotional catharsis.", mood: "Sad", streamingPlatform: "Apple TV+" },
    { title: "1 Litre of Tears", type: "J-Drama", genre: "Drama", year: "2005", rating: "8.9", description: "Based on a true story of a girl fighting a degenerative disease with courage.", whyMatch: "Sometimes we need a show that validates our tears and reminds us of life's preciousness.", mood: "Sad", streamingPlatform: "Viki" },
  ],
  romantic: [
    { title: "La La Land", type: "Movie", genre: "Romance/Musical", year: "2016", rating: "8.0", description: "A jazz musician and an aspiring actress fall in love while pursuing their dreams in Los Angeles.", whyMatch: "A sweepingly romantic musical that celebrates love, dreams, and bittersweet reality.", mood: "Romantic", streamingPlatform: "Netflix" },
    { title: "Crash Landing on You", type: "K-Drama", genre: "Romance/Comedy", year: "2019", rating: "8.7", description: "A South Korean heiress crash-lands in North Korea and falls in love with a military officer.", whyMatch: "The ultimate romantic K-Drama with chemistry that will make your heart flutter.", mood: "Romantic", streamingPlatform: "Netflix" },
    { title: "Horimiya", type: "Anime", genre: "Romance/Slice of Life", year: "2021", rating: "8.2", description: "Two high schoolers discover each other's secret sides and develop a sweet romance.", whyMatch: "Pure, genuine romance that captures the butterflies of first love perfectly.", mood: "Romantic", streamingPlatform: "Crunchyroll" },
    { title: "Pride and Prejudice", type: "Movie", genre: "Romance/Drama", year: "2005", rating: "7.8", description: "Elizabeth Bennet and Mr. Darcy navigate misunderstandings and social expectations.", whyMatch: "The timeless love story that has captivated hearts for centuries.", mood: "Romantic", streamingPlatform: "Netflix" },
    { title: "Love Between Fairy and Devil", type: "C-Drama", genre: "Romance/Fantasy", year: "2022", rating: "8.3", description: "A low-ranking fairy accidentally resurrects a sealed devil king, sparking an epic romance.", whyMatch: "A sweeping fantasy romance with breathtaking visuals and intense chemistry.", mood: "Romantic", streamingPlatform: "Netflix" },
  ],
  funny: [
    { title: "The Office", type: "Sitcom", genre: "Comedy", year: "2005", rating: "9.0", description: "A mockumentary about the everyday lives of office employees at Dunder Mifflin.", whyMatch: "The king of comfort comedy—guaranteed to make you laugh out loud!", mood: "Funny", streamingPlatform: "Peacock" },
    { title: "Gintama", type: "Anime", genre: "Comedy/Action", year: "2006", rating: "8.9", description: "A samurai in an alien-occupied Edo Japan takes on odd jobs with his eccentric friends.", whyMatch: "The funniest anime ever made with legendary parodies and fourth-wall breaks.", mood: "Funny", streamingPlatform: "Crunchyroll" },
    { title: "Vincenzo", type: "K-Drama", genre: "Dark Comedy/Crime", year: "2021", rating: "8.4", description: "An Italian-Korean mafia lawyer returns to Korea and fights corporate villains with style.", whyMatch: "Hilarious dark comedy with plot twists, charismatic characters, and clever humor.", mood: "Funny", streamingPlatform: "Netflix" },
    { title: "Brooklyn Nine-Nine", type: "Sitcom", genre: "Comedy/Crime", year: "2013", rating: "8.4", description: "A talented but immature detective works in a Brooklyn police precinct.", whyMatch: "Non-stop laughs with lovable characters and clever situational comedy.", mood: "Funny", streamingPlatform: "Peacock" },
    { title: "The Hangover", type: "Movie", genre: "Comedy", year: "2009", rating: "7.7", description: "Three friends retrace their steps after a wild bachelor party in Las Vegas.", whyMatch: "A legendary comedy that delivers the biggest laughs and most outrageous situations.", mood: "Funny", streamingPlatform: "HBO Max" },
  ],
  excited: [
    { title: "Mad Max: Fury Road", type: "Movie", genre: "Action/Sci-Fi", year: "2015", rating: "8.1", description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler with help from a drifter.", whyMatch: "Non-stop adrenaline from start to finish—the ultimate action movie experience!", mood: "Excited", streamingPlatform: "HBO Max" },
    { title: "Attack on Titan", type: "Anime", genre: "Action/Dark Fantasy", year: "2013", rating: "9.0", description: "Humanity fights for survival against giant humanoid creatures called Titans.", whyMatch: "Heart-pounding action with jaw-dropping plot twists that will keep you on the edge!", mood: "Excited", streamingPlatform: "Crunchyroll" },
    { title: "Squid Game", type: "K-Drama", genre: "Thriller/Survival", year: "2021", rating: "8.0", description: "Desperate contestants play deadly children's games for a massive cash prize.", whyMatch: "Intense, gripping, and impossible to stop watching—pure excitement!", mood: "Excited", streamingPlatform: "Netflix" },
    { title: "John Wick: Chapter 4", type: "Movie", genre: "Action/Thriller", year: "2023", rating: "7.7", description: "John Wick uncovers a path to defeating the High Table, but must face a new enemy.", whyMatch: "The most stylish and spectacular action sequences in modern cinema!", mood: "Excited", streamingPlatform: "Peacock" },
    { title: "Alice in Borderland", type: "J-Drama", genre: "Thriller/Sci-Fi", year: "2020", rating: "7.7", description: "A gamer is transported to a parallel Tokyo where he must play deadly games to survive.", whyMatch: "Mind-bending survival games with incredible twists and high-stakes tension!", mood: "Excited", streamingPlatform: "Netflix" },
  ],
  scary: [
    { title: "Hereditary", type: "Movie", genre: "Horror/Drama", year: "2018", rating: "7.3", description: "A family unravels after the death of their secretive grandmother reveals dark legacy.", whyMatch: "Genuinely terrifying with psychological horror that gets under your skin.", mood: "Scary", streamingPlatform: "Amazon Prime" },
    { title: "Sweet Home", type: "K-Drama", genre: "Horror/Thriller", year: "2020", rating: "7.4", description: "Residents of an apartment building fight to survive as humans turn into monsters.", whyMatch: "Korean horror at its finest—terrifying creature designs and emotional storytelling.", mood: "Scary", streamingPlatform: "Netflix" },
    { title: "Another", type: "Anime", genre: "Horror/Mystery", year: "2012", rating: "7.5", description: "A transfer student discovers a dark secret about his class involving a mysterious girl.", whyMatch: "Atmospheric horror anime with a chilling mystery that keeps you guessing.", mood: "Scary", streamingPlatform: "Crunchyroll" },
    { title: "The Haunting of Hill House", type: "TV Series", genre: "Horror/Drama", year: "2018", rating: "8.6", description: "Siblings who grew up in a haunted mansion face their demons as adults.", whyMatch: "Masterful horror that combines genuine scares with deep emotional family drama.", mood: "Scary", streamingPlatform: "Netflix" },
    { title: "Get Out", type: "Movie", genre: "Horror/Thriller", year: "2017", rating: "7.7", description: "A young African-American man visits his white girlfriend's parents with sinister results.", whyMatch: "A brilliant social thriller that's both genuinely scary and thought-provoking.", mood: "Scary", streamingPlatform: "Peacock" },
  ],
  "mind-blowing": [
    { title: "Inception", type: "Movie", genre: "Sci-Fi/Thriller", year: "2010", rating: "8.8", description: "A thief who enters people's dreams is given the task of planting an idea in someone's mind.", whyMatch: "Christopher Nolan's masterpiece that bends reality and blows your mind!", mood: "Mind-blowing", streamingPlatform: "Netflix" },
    { title: "Steins;Gate", type: "Anime", genre: "Sci-Fi/Thriller", year: "2011", rating: "9.1", description: "A self-proclaimed mad scientist accidentally discovers time travel via a microwave.", whyMatch: "The greatest time-travel story ever told with a mind-bending plot that rewards attention.", mood: "Mind-blowing", streamingPlatform: "Crunchyroll" },
    { title: "Dark", type: "TV Series", genre: "Sci-Fi/Mystery", year: "2017", rating: "8.8", description: "The disappearance of children in a German town reveals a sinister time-travel conspiracy.", whyMatch: "The most intricate and mind-bending TV series ever created. Prepare to have your brain explode.", mood: "Mind-blowing", streamingPlatform: "Netflix" },
    { title: "Interstellar", type: "Movie", genre: "Sci-Fi/Adventure", year: "2014", rating: "8.7", description: "Explorers travel through a wormhole in space to find a new home for humanity.", whyMatch: "A spectacular journey through space, time, and love that redefines what cinema can achieve.", mood: "Mind-blowing", streamingPlatform: "Paramount+" },
    { title: "Signal", type: "K-Drama", genre: "Crime/Sci-Fi", year: "2016", rating: "8.6", description: "A profiler communicates with a detective from the past through a mysterious walkie-talkie.", whyMatch: "A brilliant crime thriller with time-bending twists that will leave you speechless.", mood: "Mind-blowing", streamingPlatform: "Viki" },
  ],
  relaxing: [
    { title: "Yuru Camp", type: "Anime", genre: "Slice of Life", year: "2018", rating: "8.2", description: "High school girls enjoy camping at scenic locations across Japan.", whyMatch: "The coziest, most relaxing anime that feels like a warm blanket for your soul.", mood: "Relaxing", streamingPlatform: "Crunchyroll" },
    { title: "Midnight Diner", type: "J-Drama", genre: "Drama/Food", year: "2009", rating: "8.6", description: "A late-night diner owner serves food and comfort to his eclectic customers.", whyMatch: "Gentle, warm stories paired with delicious-looking food—perfect for unwinding.", mood: "Relaxing", streamingPlatform: "Netflix" },
    { title: "Our Beloved Summer", type: "K-Drama", genre: "Romance/Comedy", year: "2021", rating: "8.2", description: "Former high school couple reconnects when their old documentary goes viral.", whyMatch: "A gentle, warm romance that wraps around you like a cozy sweater.", mood: "Relaxing", streamingPlatform: "Netflix" },
    { title: "The Secret Life of Walter Mitty", type: "Movie", genre: "Adventure/Comedy", year: "2013", rating: "7.3", description: "A daydreamer embarks on a real-life adventure that surpasses even his fantasies.", whyMatch: "A visually stunning, uplifting journey that inspires without any stress.", mood: "Relaxing", streamingPlatform: "Disney+" },
    { title: "Planet Earth II", type: "Documentary", genre: "Nature", year: "2016", rating: "9.5", description: "Sir David Attenborough presents stunning footage of Earth's diverse habitats.", whyMatch: "Breathtaking nature photography with a soothing narration—pure relaxation.", mood: "Relaxing", streamingPlatform: "BBC iPlayer" },
  ],
  motivational: [
    { title: "Rocky", type: "Movie", genre: "Sports/Drama", year: "1976", rating: "8.1", description: "A small-time boxer gets a once-in-a-lifetime chance to fight the heavyweight champion.", whyMatch: "The ultimate underdog story that will make you want to conquer the world!", mood: "Motivational", streamingPlatform: "Amazon Prime" },
    { title: "Haikyuu!!", type: "Anime", genre: "Sports", year: "2014", rating: "8.7", description: "A short but determined boy aims to become a great volleyball player despite his height.", whyMatch: "The most inspiring sports anime that proves heart and determination conquer all.", mood: "Motivational", streamingPlatform: "Crunchyroll" },
    { title: "Reply 1988", type: "K-Drama", genre: "Drama/Comedy", year: "2015", rating: "9.2", description: "Five families in a Seoul neighborhood share their joys, sorrows, and growth in 1988.", whyMatch: "A beautiful story about cherishing life's moments and the people who matter most.", mood: "Motivational", streamingPlatform: "Netflix" },
    { title: "The Pursuit of Happyness", type: "Movie", genre: "Drama/Biography", year: "2006", rating: "8.0", description: "A struggling salesman takes custody of his son while pursuing his dream career.", whyMatch: "Will Smith's powerful true story that proves perseverance always pays off.", mood: "Motivational", streamingPlatform: "Netflix" },
    { title: "Jiro Dreams of Sushi", type: "Documentary", genre: "Food/Biography", year: "2011", rating: "7.9", description: "The story of 85-year-old sushi master Jiro Ono and his relentless pursuit of perfection.", whyMatch: "A testament to dedication and mastery that will inspire you to pursue excellence.", mood: "Motivational", streamingPlatform: "Amazon Prime" },
  ],
  emotional: [
    { title: "Coco", type: "Animated Movie", genre: "Animation/Family", year: "2017", rating: "8.4", description: "A boy journeys to the Land of the Dead to find his great-great-grandfather.", whyMatch: "A beautiful celebration of family and memory that will touch your deepest emotions.", mood: "Emotional", streamingPlatform: "Disney+" },
    { title: "A Silent Voice", type: "Anime Movie", genre: "Drama/Romance", year: "2016", rating: "8.2", description: "A former bully seeks redemption by reconnecting with the deaf girl he once tormented.", whyMatch: "A profound exploration of guilt, forgiveness, and human connection.", mood: "Emotional", streamingPlatform: "Netflix" },
    { title: "Move to Heaven", type: "K-Drama", genre: "Drama", year: "2021", rating: "8.6", description: "A young autistic man and his uncle clean up the possessions of the deceased.", whyMatch: "Every episode tells a heart-wrenching story about life, death, and the memories we leave behind.", mood: "Emotional", streamingPlatform: "Netflix" },
    { title: "Schindler's List", type: "Movie", genre: "War/Drama", year: "1993", rating: "9.0", description: "A German businessman saves over a thousand Jews during the Holocaust.", whyMatch: "One of cinema's most powerful and emotionally devastating masterpieces.", mood: "Emotional", streamingPlatform: "Peacock" },
    { title: "Violet Evergarden", type: "Anime", genre: "Drama/Fantasy", year: "2018", rating: "8.6", description: "A former child soldier learns about love and emotions while writing letters for others.", whyMatch: "Visually stunning with stories that will move you to tears in the most beautiful way.", mood: "Emotional", streamingPlatform: "Netflix" },
  ],
};

function detectMood(query: string): string {
  const lower = query.toLowerCase();
  let bestMood = "excited";
  let bestScore = 0;
  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) score += kw.split(" ").length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMood = mood;
    }
  }
  return bestMood;
}

function detectGenre(query: string): string | null {
  const lower = query.toLowerCase();
  for (const [genre, keywords] of Object.entries(genreKeywords)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) return genre;
    }
  }
  return null;
}

function detectContentType(query: string): string | null {
  const lower = query.toLowerCase();
  const types: Record<string, string[]> = {
    anime: ["anime", "manga"],
    kdrama: ["korean", "k-drama", "kdrama"],
    jdrama: ["japanese drama", "j-drama", "jdrama"],
    cdrama: ["chinese drama", "c-drama", "cdrama"],
    movie: ["movie", "film", "cinema"],
    series: ["series", "tv show", "show", "sitcom", "web series"],
    documentary: ["documentary", "documentaries"],
    cartoon: ["cartoon", "animated"],
  };
  for (const [type, keywords] of Object.entries(types)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) return type;
    }
  }
  return null;
}

export async function getAIRecommendations(query: string): Promise<AIResponse> {
  // Try Gemini API first
  if (GEMINI_KEY) {
    try {
      return await getGeminiRecommendations(query);
    } catch {
      // Fall through to local engine
    }
  }
  return getLocalRecommendations(query);
}

async function getGeminiRecommendations(query: string): Promise<AIResponse> {
  const prompt = `You are CineVerse AI, an expert entertainment recommendation engine. A user said: "${query}"
  
  Analyze their mood and preferences, then provide exactly 5 personalized recommendations. 
  
  Respond in this exact JSON format:
  {
    "recommendations": [
      {
        "title": "Title",
        "type": "Movie/TV Series/Anime/K-Drama/etc",
        "genre": "Genre",
        "year": "Year",
        "rating": "IMDb rating",
        "description": "Brief description",
        "whyMatch": "Why this matches their request",
        "mood": "Detected mood",
        "streamingPlatform": "Where to watch"
      }
    ],
    "summary": "Brief summary of your recommendations",
    "detectedMood": "The mood you detected",
    "followUp": "A follow-up question or suggestion"
  }`;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.8, maxOutputTokens: 2048 },
    }),
  });

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error("Failed to parse Gemini response");
}

function getLocalRecommendations(query: string): AIResponse {
  const mood = detectMood(query);
  const genre = detectGenre(query);
  const contentType = detectContentType(query);

  let recs = recommendationDB[mood] || recommendationDB.excited || [];

  // Filter by content type if detected
  if (contentType) {
    const typeMap: Record<string, string[]> = {
      anime: ["Anime", "Anime Movie"],
      kdrama: ["K-Drama"],
      jdrama: ["J-Drama"],
      cdrama: ["C-Drama"],
      movie: ["Movie", "Animated Movie", "Anime Movie"],
      series: ["TV Series", "Sitcom"],
      documentary: ["Documentary"],
      cartoon: ["Animated Movie", "Animated Series"],
    };
    const allowedTypes = typeMap[contentType] || [];
    if (allowedTypes.length > 0) {
      const filtered = recs.filter(r => allowedTypes.some(t => r.type.includes(t)));
      if (filtered.length > 0) recs = filtered;
    }
  }

  // Enhance results with genre matching
  if (genre && recs.length > 0) {
    const genreFiltered = recs.filter(r => r.genre.toLowerCase().includes(genre));
    if (genreFiltered.length >= 2) recs = genreFiltered;
  }

  // If we have too few, supplement from other moods
  if (recs.length < 3) {
    const allRecs = Object.values(recommendationDB).flat();
    const shuffled = allRecs.sort(() => Math.random() - 0.5);
    while (recs.length < 5 && shuffled.length > 0) {
      const next = shuffled.pop()!;
      if (!recs.find(r => r.title === next.title)) recs.push(next);
    }
  }

  const moodLabels: Record<string, string> = {
    happy: "Happy & Upbeat 😊",
    sad: "Melancholic & Reflective 😢",
    romantic: "Romantic & Dreamy 💕",
    funny: "Humorous & Light 😂",
    excited: "Thrilling & Exciting ⚡",
    scary: "Dark & Terrifying 👻",
    "mind-blowing": "Mind-Bending & Complex 🤯",
    relaxing: "Calm & Peaceful 🌿",
    motivational: "Inspiring & Empowering 💪",
    emotional: "Deep & Moving 🥺",
    "thought-provoking": "Intellectual & Deep 🧠",
    "family-time": "Family-Friendly & Fun 👨‍👩‍👧‍👦",
    "weekend-chill": "Binge-Worthy & Casual 🍿",
    "late-night": "Atmospheric & Intense 🌙",
    "rainy-day": "Cozy & Comforting ☔",
    party: "Fun & Social 🎉",
    lonely: "Companionable & Warm 🫂",
    stressed: "Escapist & Soothing 🧘",
    inspired: "Creative & Visionary ✨",
  };

  return {
    recommendations: recs.slice(0, 5),
    summary: `Based on your request, I've curated ${recs.slice(0, 5).length} personalized recommendations. I detected a ${moodLabels[mood] || mood} mood from your message. Each pick is specially chosen to match what you're looking for!`,
    detectedMood: moodLabels[mood] || mood,
    followUp: "Would you like more recommendations? Try telling me about a specific genre, or ask for something 'like' your favorite show!",
  };
}

export async function getAIChatResponse(message: string, history: { role: string; content: string }[]): Promise<string> {
  if (GEMINI_KEY) {
    try {
      const contents = history.map(h => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.content }],
      }));
      contents.push({ role: "user", parts: [{ text: message }] });

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: "You are CineVerse AI, a friendly and knowledgeable entertainment recommendation assistant. You help users discover movies, TV shows, anime, K-Dramas, and more based on their moods, preferences, and interests. Be enthusiastic, use emojis occasionally, and always explain why you're recommending something." }] },
          contents,
          generationConfig: { temperature: 0.8, maxOutputTokens: 1024 },
        }),
      });

      const data = await res.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackChatResponse(message);
    } catch {
      return getFallbackChatResponse(message);
    }
  }
  return getFallbackChatResponse(message);
}

function getFallbackChatResponse(message: string): string {
  const mood = detectMood(message);
  const genre = detectGenre(message);
  const contentType = detectContentType(message);
  const recs = recommendationDB[mood] || recommendationDB.excited || [];

  let response = `Great question! 🎬 Based on what you're looking for, here are my top picks:\n\n`;

  const picks = recs.slice(0, 3);
  picks.forEach((r, i) => {
    response += `${i + 1}. **${r.title}** (${r.type}, ${r.year}) ⭐ ${r.rating}\n`;
    response += `   ${r.description}\n`;
    response += `   💡 *${r.whyMatch}*\n\n`;
  });

  if (contentType) {
    response += `\nI focused on ${contentType} content since that's what you seem interested in. `;
  }
  if (genre) {
    response += `The ${genre} genre is an excellent choice! `;
  }

  response += `\nWant more recommendations? Tell me more about what you're in the mood for! 🍿`;
  return response;
}

export { detectMood, detectGenre, detectContentType };
export type { Recommendation, AIResponse };
