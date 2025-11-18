import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    // Here you would call your AI/chat logic or external API
    // For now, just echo the message back
    return NextResponse.json({
      reply: `Echo: ${message}`,
    });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
