import { getTrendingMovies, getPopularMovies, getTopRatedMovies, getDocumentaries, searchMovies } from "@/lib/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "trending";
  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

  try {
    let data;
    if (query) {
      data = await searchMovies(query, page);
    } else {
      switch (category) {
        case "popular": data = await getPopularMovies(page); break;
        case "top_rated": data = await getTopRatedMovies(page); break;
        case "documentary": data = await getDocumentaries(page); break;
        default: data = await getTrendingMovies(); break;
      }
    }
    return Response.json(data);
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
