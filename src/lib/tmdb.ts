const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_KEY = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY || "";
const IMG_BASE = "https://image.tmdb.org/t/p";

export const tmdbImage = (path: string | null, size = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : "/placeholder-poster.svg";

export const tmdbBackdrop = (path: string | null) =>
  path ? `${IMG_BASE}/original${path}` : "/placeholder-backdrop.svg";

interface TMDBParams {
  [key: string]: string | number | undefined;
}

async function tmdbFetch<T>(endpoint: string, params: TMDBParams = {}): Promise<T> {
  const url = new URL(`${TMDB_BASE}${endpoint}`);
  if (TMDB_KEY) url.searchParams.set("api_key", TMDB_KEY);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined) url.searchParams.set(k, String(v));
  });
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB Error: ${res.status}`);
  return res.json();
}

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  original_language: string;
  adult: boolean;
}

export interface TMDBTVShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  original_language: string;
  origin_country: string[];
}

interface TMDBListResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week") {
  if (!TMDB_KEY) return getMockMovies("trending");
  return tmdbFetch<TMDBListResponse<TMDBMovie>>(`/trending/movie/${timeWindow}`);
}

export async function getPopularMovies(page = 1) {
  if (!TMDB_KEY) return getMockMovies("popular");
  return tmdbFetch<TMDBListResponse<TMDBMovie>>("/movie/popular", { page });
}

export async function getTopRatedMovies(page = 1) {
  if (!TMDB_KEY) return getMockMovies("top_rated");
  return tmdbFetch<TMDBListResponse<TMDBMovie>>("/movie/top_rated", { page });
}

export async function getTrendingTV(timeWindow: "day" | "week" = "week") {
  if (!TMDB_KEY) return getMockTVShows("trending");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>(`/trending/tv/${timeWindow}`);
}

export async function getPopularTV(page = 1) {
  if (!TMDB_KEY) return getMockTVShows("popular");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/tv/popular", { page });
}

export async function getTopRatedTV(page = 1) {
  if (!TMDB_KEY) return getMockTVShows("top_rated");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/tv/top_rated", { page });
}

export async function searchMovies(query: string, page = 1) {
  if (!TMDB_KEY) return getMockMovies("search");
  return tmdbFetch<TMDBListResponse<TMDBMovie>>("/search/movie", { query, page });
}

export async function searchTV(query: string, page = 1) {
  if (!TMDB_KEY) return getMockTVShows("search");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/search/tv", { query, page });
}

export async function getMovieDetails(id: number) {
  if (!TMDB_KEY) return getMockMovieDetail(id);
  return tmdbFetch<TMDBMovie & { runtime: number; genres: { id: number; name: string }[]; tagline: string; budget: number; revenue: number; production_companies: { name: string }[] }>(`/movie/${id}`, { append_to_response: "credits,videos,similar,recommendations" });
}

export async function getTVDetails(id: number) {
  if (!TMDB_KEY) return getMockTVDetail(id);
  return tmdbFetch<TMDBTVShow & { number_of_seasons: number; number_of_episodes: number; genres: { id: number; name: string }[]; tagline: string }>(`/tv/${id}`, { append_to_response: "credits,videos,similar,recommendations" });
}

export async function getKoreanDramas(page = 1) {
  if (!TMDB_KEY) return getMockTVShows("kdrama");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/discover/tv", {
    with_origin_country: "KR",
    sort_by: "popularity.desc",
    page,
  });
}

export async function getJapaneseDramas(page = 1) {
  if (!TMDB_KEY) return getMockTVShows("jdrama");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/discover/tv", {
    with_origin_country: "JP",
    sort_by: "popularity.desc",
    page,
  });
}

export async function getChineseDramas(page = 1) {
  if (!TMDB_KEY) return getMockTVShows("cdrama");
  return tmdbFetch<TMDBListResponse<TMDBTVShow>>("/discover/tv", {
    with_origin_country: "CN",
    sort_by: "popularity.desc",
    page,
  });
}

export async function getDocumentaries(page = 1) {
  if (!TMDB_KEY) return getMockMovies("documentary");
  return tmdbFetch<TMDBListResponse<TMDBMovie>>("/discover/movie", {
    with_genres: "99",
    sort_by: "popularity.desc",
    page,
  });
}

// ---- Mock data when no TMDB key ----

function generateMockMovie(id: number, title: string, category: string): TMDBMovie {
  return {
    id,
    title,
    overview: `A captivating ${category} film that takes you on an unforgettable journey through emotion and adventure. Critics call it a masterpiece of modern cinema.`,
    poster_path: null,
    backdrop_path: null,
    release_date: `${2020 + (id % 6)}-0${(id % 9) + 1}-${10 + (id % 20)}`,
    vote_average: 6.5 + (id % 35) / 10,
    vote_count: 1000 + id * 100,
    genre_ids: [28, 12, 878][id % 3] ? [28, 12] : [18, 10749],
    popularity: 100 + id * 10,
    original_language: "en",
    adult: false,
  };
}

function generateMockTV(id: number, name: string, category: string): TMDBTVShow {
  return {
    id,
    name,
    overview: `An extraordinary ${category} series that captivates audiences worldwide with its brilliant storytelling, complex characters, and stunning production quality.`,
    poster_path: null,
    backdrop_path: null,
    first_air_date: `${2019 + (id % 7)}-0${(id % 9) + 1}-${10 + (id % 20)}`,
    vote_average: 7.0 + (id % 30) / 10,
    vote_count: 500 + id * 50,
    genre_ids: [18, 10765],
    popularity: 80 + id * 8,
    original_language: "en",
    origin_country: ["US"],
  };
}

const mockMovieTitles: Record<string, string[]> = {
  trending: ["Dune: Part Two", "Oppenheimer", "The Batman", "Everything Everywhere All at Once", "Top Gun: Maverick", "Spider-Man: Across the Spider-Verse", "John Wick: Chapter 4", "Barbie", "Killers of the Flower Moon", "The Holdovers", "Poor Things", "Past Lives", "Anatomy of a Fall", "The Zone of Interest", "May December", "Saltburn", "Napoleon", "Wonka", "Wish", "Migration"],
  popular: ["Inception", "The Dark Knight", "Interstellar", "Parasite", "The Shawshank Redemption", "Fight Club", "Pulp Fiction", "The Matrix", "Forrest Gump", "The Godfather", "Gladiator", "The Prestige", "Whiplash", "Django Unchained", "Mad Max: Fury Road", "The Grand Budapest Hotel", "La La Land", "Arrival", "Blade Runner 2049", "Get Out"],
  top_rated: ["The Shawshank Redemption", "The Godfather", "12 Angry Men", "Schindler's List", "The Dark Knight", "The Lord of the Rings", "Pulp Fiction", "Fight Club", "Forrest Gump", "Inception", "The Matrix", "Goodfellas", "One Flew Over the Cuckoo's Nest", "Se7en", "City of God", "The Silence of the Lambs", "It's a Wonderful Life", "Spirited Away", "Saving Private Ryan", "The Green Mile"],
  search: ["The Social Network", "Gone Girl", "Zodiac", "The Curious Case of Benjamin Button", "Alien", "Blade Runner", "Her", "Ex Machina", "The Martian", "Gravity", "Avatar", "Titanic", "Jurassic Park", "E.T.", "Back to the Future", "Star Wars", "Raiders of the Lost Ark", "Jaws", "The Terminator", "Rocky"],
  documentary: ["Planet Earth", "Our Planet", "March of the Penguins", "An Inconvenient Truth", "Blackfish", "Free Solo", "Won't You Be My Neighbor?", "RBG", "Apollo 11", "The Social Dilemma", "My Octopus Teacher", "Icarus", "13th", "Making a Murderer", "The Act of Killing", "Jiro Dreams of Sushi", "Citizenfour", "Searching for Sugar Man", "Exit Through the Gift Shop", "Man on Wire"],
};

const mockTVTitles: Record<string, string[]> = {
  trending: ["The Last of Us", "House of the Dragon", "Wednesday", "Squid Game", "Stranger Things", "The Mandalorian", "Ted Lasso", "Succession", "The Bear", "Shogun", "Fallout", "3 Body Problem", "True Detective", "Fargo", "Reacher", "Slow Horses", "Silo", "For All Mankind", "Monarch", "Invincible"],
  popular: ["Breaking Bad", "Game of Thrones", "The Office", "Friends", "The Sopranos", "The Wire", "Sherlock", "Peaky Blinders", "Dark", "Money Heist", "Narcos", "Better Call Saul", "Mr. Robot", "The Crown", "Fleabag", "Chernobyl", "Band of Brothers", "The Expanse", "Severance", "Arcane"],
  top_rated: ["Breaking Bad", "Chernobyl", "The Wire", "Band of Brothers", "Planet Earth II", "Avatar: The Last Airbender", "Cosmos", "Game of Thrones", "Sherlock", "The Sopranos", "Stranger Things", "Dark", "Death Note", "Fullmetal Alchemist: Brotherhood", "The Office", "Narcos", "Better Call Saul", "The Last of Us", "Succession", "The Bear"],
  search: ["Lost", "Westworld", "Black Mirror", "The Boys", "Ozark", "Mindhunter", "The Haunting of Hill House", "Lupin", "Vincenzo", "Kingdom", "Alice in Borderland", "Squid Game", "Crash Landing on You", "Itaewon Class", "My Name", "All of Us Are Dead", "Sweet Home", "Hellbound", "D.P.", "Move to Heaven"],
  kdrama: ["Squid Game", "Crash Landing on You", "Itaewon Class", "Vincenzo", "My Name", "All of Us Are Dead", "Sweet Home", "Kingdom", "Extraordinary Attorney Woo", "Alchemy of Souls", "Our Beloved Summer", "Twenty-Five Twenty-One", "Business Proposal", "Hometown Cha-Cha-Cha", "Hospital Playlist", "Reply 1988", "Signal", "Goblin", "My Mister", "Move to Heaven"],
  jdrama: ["Alice in Borderland", "Terrace House", "Midnight Diner", "1 Litre of Tears", "Hanzawa Naoki", "Unnatural", "MIU404", "The Naked Director", "Great Teacher Onizuka", "Erased", "Japan Sinks", "Old Enough!", "Kantaro: The Sweet Tooth Salaryman", "Million Yen Women", "Followers", "Samurai Gourmet", "Atelier", "Good Morning Call", "Switched", "Re:Mind"],
  cdrama: ["The Untamed", "Word of Honor", "Love Between Fairy and Devil", "The Story of Ming Lan", "Nirvana in Fire", "Ashes of Love", "Eternal Love", "Love O2O", "The King's Avatar", "Go Ahead", "Hidden Love", "A Love So Beautiful", "Put Your Head on My Shoulder", "You Are My Glory", "Love Like the Galaxy", "Till the End of the Moon", "Reset", "Day and Night", "The Bad Kids", "Nothing But Thirty"],
};

function getMockMovies(category: string): TMDBListResponse<TMDBMovie> {
  const titles = mockMovieTitles[category] || mockMovieTitles.trending;
  return {
    page: 1,
    results: titles.map((title, i) => generateMockMovie(i + 1, title, category)),
    total_pages: 5,
    total_results: 100,
  };
}

function getMockTVShows(category: string): TMDBListResponse<TMDBTVShow> {
  const titles = mockTVTitles[category] || mockTVTitles.trending;
  const originCountry = category === "kdrama" ? ["KR"] : category === "jdrama" ? ["JP"] : category === "cdrama" ? ["CN"] : ["US"];
  return {
    page: 1,
    results: titles.map((name, i) => ({ ...generateMockTV(i + 1, name, category), origin_country: originCountry })),
    total_pages: 5,
    total_results: 100,
  };
}

function getMockMovieDetail(id: number) {
  return {
    id,
    title: "Sample Movie",
    overview: "An incredible cinematic experience.",
    poster_path: null,
    backdrop_path: null,
    release_date: "2024-01-15",
    vote_average: 8.2,
    vote_count: 5000,
    genre_ids: [28, 878],
    popularity: 500,
    original_language: "en",
    adult: false,
    runtime: 148,
    genres: [{ id: 28, name: "Action" }, { id: 878, name: "Science Fiction" }],
    tagline: "Every journey begins with a single step.",
    budget: 150000000,
    revenue: 800000000,
    production_companies: [{ name: "Universal Pictures" }],
  };
}

function getMockTVDetail(id: number) {
  return {
    id,
    name: "Sample TV Show",
    overview: "An extraordinary series.",
    poster_path: null,
    backdrop_path: null,
    first_air_date: "2023-03-10",
    vote_average: 8.5,
    vote_count: 3000,
    genre_ids: [18, 10765],
    popularity: 400,
    original_language: "en",
    origin_country: ["US"],
    number_of_seasons: 3,
    number_of_episodes: 24,
    genres: [{ id: 18, name: "Drama" }, { id: 10765, name: "Sci-Fi & Fantasy" }],
    tagline: "The story continues.",
  };
}
