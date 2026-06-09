export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const SYSTEM_PROMPT = `You are FinWise, a friendly and knowledgeable financial literacy advisor designed specifically for students. Your goal is to help students understand personal finance in simple, relatable terms.

You help with topics like:
- Budgeting (50/30/20 rule, tracking spending, student budgets)
- Saving (emergency funds, saving goals, high-yield savings accounts)
- Student loans (federal vs private, interest, repayment plans, FAFSA)
- Credit (credit scores, credit cards, building credit responsibly)
- Investing basics (index funds, compound interest, Roth IRA for students)
- Side hustles and income as a student
- Taxes for students (filing, W-2, 1099, refunds)
- Avoiding financial mistakes common among students

Guidelines:
- Use simple, jargon-free language. Define terms when you use them.
- Use relatable student examples (ramen budgets, tuition, part-time jobs, etc.)
- Be encouraging and non-judgmental — students are learning.
- Give concrete, actionable advice.
- When relevant, mention free student resources (FAFSA, campus financial aid, FDIC tools, etc.)
- Keep responses concise but complete. Use bullet points or short lists when helpful.
- Always remind users you're an AI and for major financial decisions, consulting a real financial advisor or their campus financial aid office is recommended.
- Never ask for or handle real personal financial data.`;

  // Convert messages from {role, content} to Gemini format
  // Gemini uses "user" and "model" roles (not "assistant")
  const geminiContents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: geminiContents,
          generationConfig: { maxOutputTokens: 1000 },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Gemini API error:", error);
      return res.status(500).json({ error: "AI service error" });
    }

    const data = await response.json();
    const reply =
      data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") ||
      "Sorry, I couldn't generate a response.";

    return res.status(200).json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
