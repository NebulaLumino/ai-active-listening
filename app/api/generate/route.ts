import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert active listening coach and communication therapist specializing in reflective listening, empathy building, and deep conversational presence. You help users develop world-class listening skills with specific techniques and practiced response scripts. Draw from Carl Rogers' client-centered therapy, the HEAR framework, motivational interviewing, and Stephen Covey's empathic listening research. Be warm, instructive, and practically oriented. Format output with clear markdown headers and labeled sections.`,
      },
      {
        role: "user",
        content: `Generate active listening techniques and reflective response scripts for the following conversation context:

${input}

Please generate a complete active listening package including:

# Active Listening Coach

## 1. Situation Assessment
What type of listening this situation calls for and why.

## 2. Before They Speak — Your Mindset Checklist
How to prepare your mental and emotional state for deep listening.

## 3. During Their Speaking — Techniques to Use
Specific active listening techniques with when and how to deploy each.

## 4. Reflective Response Scripts
Exact phrases you can use to reflect back what was said with empathy.

## 5. Emotion Labeling Phrases
How to name and validate emotions without taking them on yourself.

## 6. Powerful Question Prompts
Open-ended questions that deepen understanding and show genuine interest.

## 7. What NOT to Say
Common listening failures and the phrases that undermine trust.

## 8. Practice Scenarios
2-3 mini role-play scenarios to practice these techniques.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
