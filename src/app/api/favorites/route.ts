import { db } from "@/db";
import { favorites } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET() {
  try {
    const items = await db.select().from(favorites).orderBy(favorites.createdAt);
    return Response.json({ items });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mediaType, mediaId, title, posterUrl, rating, year } = body;
    
    const existing = await db.select().from(favorites)
      .where(and(eq(favorites.mediaId, String(mediaId)), eq(favorites.mediaType, mediaType)));
    
    if (existing.length > 0) {
      await db.delete(favorites)
        .where(and(eq(favorites.mediaId, String(mediaId)), eq(favorites.mediaType, mediaType)));
      return Response.json({ action: "removed" });
    }
    
    await db.insert(favorites).values({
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
