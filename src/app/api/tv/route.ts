import { getTrendingTV, getPopularTV, getTopRatedTV, getKoreanDramas, getJapaneseDramas, getChineseDramas, searchTV } from "@/lib/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "trending";
  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

  try {
    let data;
    if (query) {
      data = await searchTV(query, page);
    } else {
      switch (category) {
        case "popular": data = await getPopularTV(page); break;
        case "top_rated": data = await getTopRatedTV(page); break;
        case "kdrama": data = await getKoreanDramas(page); break;
        case "jdrama": data = await getJapaneseDramas(page); break;
        case "cdrama": data = await getChineseDramas(page); break;
        default: data = await getTrendingTV(); break;
      }
    }
    return Response.json(data);
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
