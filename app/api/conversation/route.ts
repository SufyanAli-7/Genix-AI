import { NextResponse } from "next/server";
import { increaseApiLimit, checkApiLimit } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription";

// Pollinations.AI API configuration
const POLLINATIONS_API_URL = "https://text.pollinations.ai/openai";
const POLLINATIONS_API_TOKEN = process.env.POLLINATIONS_API_TOKEN;

// Available models: openai, openai-large, mistral, llama, claude-hybridspace
const MODEL = "openai";

export async function POST(req: Request) {
  try {
    // Get request body
    const body = await req.json();
    const { messages } = body;

    if (!messages) {
      return new NextResponse("Messages are required", { status: 400 });
    }

    const freeTrial = await checkApiLimit();
    const isPro = await checkSubscription();

    if (!freeTrial && !isPro) {
      return new NextResponse("Free trial has expired.", { status: 403 });
    }

    // Call Pollinations.AI text generation endpoint
    const response = await fetch(POLLINATIONS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(POLLINATIONS_API_TOKEN && { "Authorization": `Bearer ${POLLINATIONS_API_TOKEN}` }),
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        private: true, // For privacy
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.log("[POLLINATIONS_ERROR]", errorText);
      return new NextResponse("Failed to get response from AI", { status: 500 });
    }

    const data = await response.json();

    if (!isPro) {
      await increaseApiLimit();
    }

    // Return the assistant message in the expected format
    return NextResponse.json({
      role: "assistant",
      content: data.choices[0]?.message?.content || "No response generated",
    });
  } catch (error) {
    console.log("[CONVERSATION_ERROR]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}