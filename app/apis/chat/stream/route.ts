import { NextRequest } from "next/server";

export const runtime = "edge"; // Enable streaming

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      // Example: stream 3 chunks, one per second
      for (let i = 0; i < 3; i++) {
        const data = JSON.stringify({ content: `Chunk ${i + 1}` });
        controller.enqueue(encoder.encode(`data: ${data}\n`));
        await new Promise((r) => setTimeout(r, 1000));
      }
      controller.enqueue(encoder.encode("data: [DONE]\n"));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
