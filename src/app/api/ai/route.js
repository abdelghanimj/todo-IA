import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  try {
    const { title } = await req.json();
    console.log("📌 Received task title:", title);

    if (!process.env.OPENAI_API_KEY) {
      console.warn("⚠️ OPENAI_API_KEY not found!");
      // fallback: return false
      return new Response(
        JSON.stringify({ completed: false, error: "No API key found, fallback used" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 🔹 Try AI
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an AI. Answer ONLY with true or false. Return true if the task is already completed, otherwise return false.",
        },
        {
          role: "user",
          content: `Is the task "${title}" completed?`,
        },
      ],
    });

    const aiText = response.choices[0].message.content.trim().toLowerCase();
    const completed = aiText === "true";
    console.log("📌 AI response:", aiText, "| completed:", completed);

    return new Response(JSON.stringify({ completed }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("❌ AI error:", error);

    // 🔹 Fallback: if quota exceeded or any AI error, use random or false
    const fallbackCompleted = false; // أو Math.random() > 0.5
    console.warn("⚠️ Using fallback for completed:", fallbackCompleted);

    return new Response(
      JSON.stringify({ completed: fallbackCompleted, error: error.message }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }
}