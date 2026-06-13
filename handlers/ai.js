const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const D = "━━━━━━━━━━━━━━━━━━━━━";
const T = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const SYSTEM_PROMPT = `You are a helpful AI assistant inside a WhatsApp bot called "Umar J's Hub". 
Keep responses concise and clear — this is a chat interface. 
Use simple formatting: bold with *asterisks*, no markdown headers.
Max 3-4 short paragraphs. Get straight to the point.`;

async function handleAI(sock, jid, query) {
  if (!query) {
    await sock.sendMessage(jid, {
      text:
        `🤖 *AI Assistant*\n` +
        `${D}\n\n` +
        `Ask me anything!\n\n` +
        `*How to use:*\n` +
        `  !ai what is quantum physics\n` +
        `  !ai write a poem about rain\n` +
        `  !ai explain black holes simply\n` +
        `  !ai translate "hello" to arabic\n\n` +
        `${T}\n` +
        `_Just type *!ai* followed by your question_`,
    });
    return;
  }

  // Send typing indicator
  await sock.sendPresenceUpdate("composing", jid);

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: query },
      ],
      max_tokens: 1024,
    });

    const reply = completion.choices[0]?.message?.content || "No response received.";

    await sock.sendMessage(jid, {
      text:
        `🤖 *AI Assistant*\n` +
        `${D}\n\n` +
        `${reply}\n\n` +
        `${T}\n` +
        `_Ask another: !ai your question_`,
    });

  } catch (err) {
    console.error("❌ Groq error:", err.message);
    await sock.sendMessage(jid, {
      text: `🤖 *AI Assistant*\n${D}\n\n⚠️ AI is taking a break, try again in a moment.`,
    });
  } finally {
    await sock.sendPresenceUpdate("available", jid);
  }
}

module.exports = { handleAI };
