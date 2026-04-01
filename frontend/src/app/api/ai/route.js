import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // تأكد من وجود key فـ .env
});

export async function POST(req) {
  try {
    const { title } = await req.json();

    // طلب من AI باش يقرر واش المهمة مكتملة أو لا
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
    const completed = aiText === "true"; // تحويل النص boolean

    return new Response(JSON.stringify({ completed }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("AI error:", error);
    return new Response(
      JSON.stringify({ error: "AI processing failed" }),
      { status: 500 }
    );
  }
}