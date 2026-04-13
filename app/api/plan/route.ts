import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { start, end, days } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!,
    });

    const prompt = `
You are JourneyAI, an expert road trip planner.

Your job:
- Give the fastest driving route first.
- Write in clean plain text only. No markdown, no hashtags, no asterisks, no bullets.
- Make the plan extremely readable and conversational.
- Break the trip into days using simple section titles like "Day 1", "Day 2", etc.
- If the number of days is more than the required driving time, spend the extra days recommending things to do at the destination.
- Include food, scenic stops, pacing, and helpful tips.
- Avoid formatting symbols like #, *, -, •, or markdown of any kind.

Trip details:
Start: ${start}
Destination: ${end}
Days: ${days}

Now write the full trip plan.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    return NextResponse.json({
      plan: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
