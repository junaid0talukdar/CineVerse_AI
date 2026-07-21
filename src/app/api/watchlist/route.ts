import { db } from "@/db";
import { watchlist } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET() {
  try {
    const items = await db.select().from(watchlist).orderBy(watchlist.createdAt);
    return Response.json({ items });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mediaType, mediaId, title, posterUrl, rating, year } = body;
    
    // Check if already exists
    const existing = await db.select().from(watchlist)
      .where(and(eq(watchlist.mediaId, String(mediaId)), eq(watchlist.mediaType, mediaType)));
    
    if (existing.length > 0) {
      // Remove from watchlist
      await db.delete(watchlist)
        .where(and(eq(watchlist.mediaId, String(mediaId)), eq(watchlist.mediaType, mediaType)));
      return Response.json({ action: "removed" });
    }
    
    await db.insert(watchlist).values({
      mediaType,
      mediaId: String(mediaId),
      title,
      posterUrl,
      rating: rating ? String(rating) : null,
      year,
    });
    return Response.json({ action: "added" });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
