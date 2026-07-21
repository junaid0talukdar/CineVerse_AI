import { getAIRecommendations } from "@/lib/ai-engine";
import { db } from "@/db";
import { searchHistory, recommendations } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const { query } = await request.json();
    if (!query || typeof query !== "string") {
      return Response.json({ error: "Query is required" }, { status: 400 });
    }

    const result = await getAIRecommendations(query);

    // Save to database
    try {
      await db.insert(searchHistory).values({ query, resultCount: result.recommendations.length });
      await db.insert(recommendations).values({
        query,
        mood: result.detectedMood,
        results: result.recommendations as unknown as Record<string, unknown>[],
      });
    } catch {
      // Non-critical, continue
    }

    return Response.json(result);
  } catch (e) {
    return Response.json({ error: "Failed to get recommendations", details: String(e) }, { status: 500 });
  }
}
