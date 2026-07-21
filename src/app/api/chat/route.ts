import { getAIChatResponse } from "@/lib/ai-engine";
import { db } from "@/db";
import { chatMessages } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const { message, sessionId, history } = await request.json();
    if (!message || typeof message !== "string") {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const sid = sessionId || "default";
    const chatHistory = Array.isArray(history) ? history : [];

    const response = await getAIChatResponse(message, chatHistory);

    // Save to DB
    try {
      await db.insert(chatMessages).values([
        { sessionId: sid, role: "user", content: message },
        { sessionId: sid, role: "assistant", content: response },
      ]);
    } catch {
      // Non-critical
    }

    return Response.json({ response, sessionId: sid });
  } catch (e) {
    return Response.json({ error: "Failed to process chat", details: String(e) }, { status: 500 });
  }
}
