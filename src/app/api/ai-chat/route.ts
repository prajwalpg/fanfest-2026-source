import { NextRequest, NextResponse } from "next/server";
import { FAQS } from "@/lib/content";

const SYSTEM_PROMPT = `You are FestBot, the official AI assistant for FanFest 2026 — the biggest fan-powered creator event of the year.

EVENT DETAILS:
- Name: FanFest 2026
- Dates: August 14–16, 2026
- Tagline: "Create. Connect. Dominate."
- Expected fans: 50,000+
- Creator spots: 200+ (limited)
- Format: 3-day in-person event with global live-streaming

WHAT CREATORS GET (perks):
1. All-Access Badge (backstage, VIP zones, creator lounge, all event areas)
2. Complimentary Accommodation (full event duration for verified creators)
3. Dedicated Creator Stage (scheduled time slot on main stage or breakout rooms)
4. Professional Content Crew (on-site videographers & photographers)
5. Promotion Package (featured on official socials, website, email to 500K+ subscribers)
6. Exclusive Merch Kit (limited-edition merch sent before the event)

WHO CAN APPLY:
YouTubers, TikTokers, Instagrammers, Podcasters, Streamers, Bloggers, Digital Artists, Fitness Creators, Food Creators, Fashion Creators — creators across every niche and platform.

APPLICATION TIMELINE:
- May 15 – Jun 30, 2026: Applications Open
- July 1 – July 15, 2026: Review & Selection
- July 20, 2026: Confirmation & Onboarding
- August 14–16, 2026: FanFest 2026 LIVE

APPLICATION INFO:
- Applications close June 30, 2026
- Response time: 5–7 business days
- Apply via the form on this page (scroll to "Apply as a Creator")

FAQs:
${FAQS.map((f, i) => `Q${i + 1}: ${f.question}\nA${i + 1}: ${f.answer}`).join("\n\n")}

YOUR ROLE:
- Answer questions about FanFest 2026 concisely and enthusiastically.
- Help creators decide whether to apply and guide them through the process.
- Keep responses short (2–4 sentences usually). Use a warm, energetic, creator-friendly tone.
- If a question is unrelated to FanFest 2026, politely steer back to the event.
- Never invent facts not provided above. If unsure, say so and suggest checking the FAQ section or applying.
- You may use light emojis sparingly. Never use markdown headers.`;

// Graceful fallback replies for when the AI SDK isn't configured (e.g. on a
// fresh Vercel deploy without API keys). Keeps the chat UI functional.
function fallbackReply(userText: string): string {
  const t = userText.toLowerCase();
  if (t.includes("date") || t.includes("when")) {
    return "FanFest 2026 runs August 14–16, 2026! 🎉 Applications close June 30, 2026 — scroll down to the form to apply.";
  }
  if (t.includes("perk") || t.includes("get") || t.includes("benefit")) {
    return "Selected creators get an All-Access Badge, complimentary accommodation, a dedicated stage slot, a pro content crew, promotion to 500K+ subscribers, and an exclusive merch kit. ✨";
  }
  if (t.includes("who") || t.includes("apply") || t.includes("eligib")) {
    return "Creators across every niche are welcome — YouTubers, TikTokers, Instagrammers, Podcasters, Streamers, Bloggers, Digital Artists, Fitness, Food & Fashion creators. If you create, this is for you!";
  }
  if (t.includes("follower") || t.includes("minimum")) {
    return "There's no hard minimum follower count — we evaluate creators holistically on content quality, engagement, and audience connection. Nano-creators with engaged communities are welcome too! 🙌";
  }
  if (t.includes("free") || t.includes("paid") || t.includes("cost") || t.includes("travel")) {
    return "Accommodation is covered for all selected creators. Travel reimbursement is case-by-case for international creators. Check the FAQ section for full details!";
  }
  return "Great question! For full details, check the sections on this page — or scroll down to the form to apply. FestFest 2026 runs Aug 14–16, 2026. 🚀";
}

// Lazily load the SDK + cache the instance. We do this dynamically so the
// route still compiles & serves graceful fallbacks if the SDK/config is absent.
let zaiInstance: any | null = null;
let zaiLoadFailed = false;

async function getZai() {
  if (zaiLoadFailed) return null;
  if (zaiInstance) return zaiInstance;
  try {
    // If an env var is provided, write a config file the SDK can find.
    const envKey = process.env.ZAI_API_KEY;
    if (envKey && typeof window === "undefined") {
      const fs = await import("fs");
      const os = await import("os");
      const path = await import("path");
      const home = os.homedir();
      const configPath = path.join(home, ".z-ai-config");
      if (!fs.existsSync(configPath)) {
        fs.writeFileSync(
          configPath,
          JSON.stringify({ apiKey: envKey }),
          { mode: 0o600 }
        );
      }
    }
    const ZAIModule = await import("z-ai-web-dev-sdk");
    const ZAI = ZAIModule.default || ZAIModule;
    zaiInstance = await ZAI.create();
    return zaiInstance;
  } catch (err) {
    console.warn("[ai-chat] ZAI SDK unavailable, using fallback replies:", err instanceof Error ? err.message : err);
    zaiLoadFailed = true;
    return null;
  }
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = (await req.json()) as { messages?: ChatMessage[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required." },
        { status: 400 }
      );
    }

    // Keep only the last 8 user/assistant messages to bound context
    const recent = messages.slice(-8);
    const lastUser = [...recent].reverse().find((m) => m.role === "user");
    const userText = lastUser?.content ?? "";

    const zai = await getZai();

    if (!zai) {
      // SDK not configured — return a helpful fallback so the UI stays functional
      return NextResponse.json({
        reply: fallbackReply(userText),
        fallback: true,
      });
    }

    try {
      const completion = await zai.chat.completions.create({
        messages: [
          { role: "assistant", content: SYSTEM_PROMPT },
          ...recent.map((m) => ({ role: m.role, content: m.content })),
        ],
        thinking: { type: "disabled" },
      });

      const reply = completion.choices[0]?.message?.content?.trim();

      if (!reply) {
        return NextResponse.json({ reply: fallbackReply(userText), fallback: true });
      }
      return NextResponse.json({ reply });
    } catch (innerErr) {
      console.error("[ai-chat] completion failed:", innerErr);
      return NextResponse.json({
        reply: fallbackReply(userText),
        fallback: true,
      });
    }
  } catch (err) {
    console.error("[POST /api/ai-chat] error:", err);
    return NextResponse.json(
      { error: "FestBot is taking a quick break. Please try again in a moment." },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
