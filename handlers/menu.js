const path = require("path");
const fs = require("fs");
const { categories, moreProjects } = require("../data/tools");

const D = "━━━━━━━━━━━━━━━━━━━━━";
const T = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const ASSETS = path.join(__dirname, "../assets");

// ── WELCOME ──────────────────────────────────────────────
async function sendWelcome(sock, jid) {
  const text =
    `🚀 *Umar J's Hub*\n` +
    `${D}\n` +
    `_Tools · Apps · Projects_\n` +
    `_Built from scratch. Free to use._\n\n` +
    `✨ *Special Commands:*\n` +
    `  🤖 *!ai* _your question_ — Ask AI anything\n` +
    `  🎵 *!play* _song name_ — Play music in chat\n\n` +
    `${T}\n` +
    `*Pick a category:*\n\n` +
    categories.map((cat, i) =>
      `  *${i + 1}.* ${cat.emoji} *${cat.title}*`
    ).join("\n") + "\n" +
    `  *${categories.length + 1}.* 🗂️ *More Projects*\n\n` +
    `${T}\n` +
    `_Reply with a number to continue_`;

  const menuImagePath = path.join(ASSETS, "menu.jpg");
  try {
    const imageBuffer = fs.readFileSync(menuImagePath);
    await sock.sendMessage(jid, { image: imageBuffer, caption: text });
  } catch {
    await sock.sendMessage(jid, { text });
  }
}

// ── MAIN MENU ─────────────────────────────────────────────
async function sendMainMenu(sock, jid) {
  const text =
    `🗂️ *Main Menu*\n` +
    `${D}\n\n` +
    `*Pick a category:*\n\n` +
    categories.map((cat, i) =>
      `  *${i + 1}.* ${cat.emoji} *${cat.title}*`
    ).join("\n") + "\n" +
    `  *${categories.length + 1}.* 🗂️ *More Projects*\n\n` +
    `${T}\n` +
    `_Reply with a number to continue_`;

  await sock.sendMessage(jid, { text });
}

// ── CATEGORY MENU ─────────────────────────────────────────
async function sendCategoryMenu(sock, jid, categoryId) {
  const cat = categories.find((c) => c.id === categoryId);
  if (!cat) return;

  const text =
    `${cat.emoji} *${cat.title}*\n` +
    `${D}\n\n` +
    cat.tools.map((tool, i) =>
      `  *${i + 1}.* ${tool.title}`
    ).join("\n") + "\n\n" +
    `${T}\n` +
    `  *0.*  🏠 Main Menu\n\n` +
    `_Reply with a number to open a tool_`;

  await sock.sendMessage(jid, { text });
}

// ── TOOL PAGE ─────────────────────────────────────────────
async function sendToolMessage(sock, jid, toolId) {
  let tool = null;
  let cat = null;

  for (const c of categories) {
    const found = c.tools.find((t) => t.id === toolId);
    if (found) { tool = found; cat = c; break; }
  }
  if (!tool) return;

  const caption =
    `${cat.emoji} *${cat.title}*  ›  *${tool.title}*\n` +
    `${D}\n\n` +
    `📌 ${tool.description}\n\n` +
    `🔗 ${tool.url}\n\n` +
    `${T}\n` +
    `  *0.*  ⬅️  Back to ${cat.emoji} ${cat.title}\n` +
    `  *00.* 🏠 Main Menu`;

  const imagePath = path.join(ASSETS, `${tool.id}.jpg`);

  try {
    const imageBuffer = fs.readFileSync(imagePath);
    await sock.sendMessage(jid, {
      image: imageBuffer,
      caption,
    });
  } catch (err) {
    console.warn(`⚠️  Image not found for ${tool.id}, sending text only`);
    await sock.sendMessage(jid, { text: caption });
  }
}

// ── MORE PROJECTS ──────────────────────────────────────────
async function sendMoreProjects(sock, jid) {
  const text =
    `🗂️ *More Projects*\n` +
    `${D}\n` +
    `_Fully built — local tools, bots & apps_\n\n` +
    moreProjects.map((p, i) =>
      `  *${i + 1}.* *${p.title}*\n` +
      `       _${p.description}_`
    ).join("\n") + "\n\n" +
    `${T}\n` +
    `💻 github.com/umarj-max\n\n` +
    `  *0.*  🏠 Main Menu`;

  await sock.sendMessage(jid, { text });
}

module.exports = {
  sendWelcome,
  sendMainMenu,
  sendCategoryMenu,
  sendToolMessage,
  sendMoreProjects,
  categories,
};
