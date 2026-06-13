require("dotenv").config();

const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = require("@whiskeysockets/baileys");
const qrcode = require("qrcode-terminal");
const path = require("path");

const {
  sendWelcome,
  sendMainMenu,
  sendCategoryMenu,
  sendToolMessage,
  sendMoreProjects,
  categories,
} = require("./handlers/menu");

const { moreProjects } = require("./data/tools");
const { handleAI } = require("./handlers/ai");
const { handlePlay } = require("./handlers/play");

const sessions = {};

function getSession(jid) {
  if (!sessions[jid]) sessions[jid] = { state: "main" };
  return sessions[jid];
}

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState(
    path.join(__dirname, "auth")
  );

  const { version } = await fetchLatestBaileysVersion();
  console.log(`✅ Baileys v${version.join(".")}`);

  const sock = makeWASocket({
    version,
    auth: state,
    printQRInTerminal: false,
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log("\n📱 Scan QR:\n");
      qrcode.generate(qr, { small: true });
    }
    if (connection === "close") {
      const reconnect =
        lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log("⚠️  Closed. Reconnect:", reconnect);
      if (reconnect) setTimeout(startBot, 3000);
      else console.log("❌ Logged out — delete /auth and restart.");
    }
    if (connection === "open") console.log("✅ Bot is live!\n");
  });

  sock.ev.on("messages.upsert", async ({ messages, type }) => {
    if (type !== "notify") return;

    for (const msg of messages) {
      if (msg.key.fromMe) continue;
      if (msg.key.remoteJid === "status@broadcast") continue;
      if (msg.key.remoteJid.endsWith("@g.us")) continue;
      const jid = msg.key.remoteJid;
      const raw = (
        msg.message?.conversation ||
        msg.message?.extendedTextMessage?.text ||
        ""
      ).trim();

      if (!raw) continue;

      const input = raw.toLowerCase();
      const session = getSession(jid);
      console.log(`💬 [${session.state}] "${raw}" from ${jid}`);

      try {

        // ── COMMANDS (work from anywhere) ──────────────
        if (input.startsWith("!ai")) {
          const query = raw.slice(3).trim();
          await handleAI(sock, jid, query);
          continue;
        }

        if (input.startsWith("!play")) {
          const query = raw.slice(5).trim();
          await handlePlay(sock, jid, query);
          continue;
        }

        // ── Global resets ──────────────────────────────
        if (["menu", "hi", "hello", "start", "hey"].includes(input)) {
          sessions[jid] = { state: "main" };
          await sendWelcome(sock, jid);
          continue;
        }

        // ── main ──────────────────────────────────────
        if (session.state === "main") {
          const n = parseInt(raw);
          if (isNaN(n)) { await sendMainMenu(sock, jid); continue; }

          if (n === categories.length + 1) {
            sessions[jid] = { state: "more" };
            await sendMoreProjects(sock, jid);
          } else if (categories[n - 1]) {
            const cat = categories[n - 1];
            sessions[jid] = { state: "category", categoryId: cat.id };
            await sendCategoryMenu(sock, jid, cat.id);
          } else {
            await sendMainMenu(sock, jid);
          }
          continue;
        }

        // ── more projects ─────────────────────────────
        if (session.state === "more") {
          if (raw === "0" || input === "menu") {
            sessions[jid] = { state: "main" };
            await sendMainMenu(sock, jid);
          } else if (!isNaN(parseInt(raw))) {
            const n = parseInt(raw);
            const project = moreProjects[n - 1];
            if (project) {
              sessions[jid] = { state: "more_detail" };
              await sock.sendMessage(jid, {
                text:
                  `🗂️ *${project.title}*\n` +
                  `━━━━━━━━━━━━━━━━━━━━━\n\n` +
                  `_${project.description}_\n\n` +
                  `⚠️ This project is *not available online*\n` +
                  `_Runs locally or is a private app._\n\n` +
                  `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n` +
                  `  *0.*  ⬅️  Back to More Projects\n` +
                  `  *00.* 🏠 Main Menu`,
              });
            } else {
              await sendMoreProjects(sock, jid);
            }
          } else {
            await sendMoreProjects(sock, jid);
          }
          continue;
        }

        // ── more projects detail ───────────────────────
        if (session.state === "more_detail") {
          if (raw === "0") {
            sessions[jid] = { state: "more" };
            await sendMoreProjects(sock, jid);
          } else if (raw === "00" || input === "menu") {
            sessions[jid] = { state: "main" };
            await sendMainMenu(sock, jid);
          } else {
            await sock.sendMessage(jid, {
              text: `_Reply *0* to go back\nReply *00* for Main Menu_`,
            });
          }
          continue;
        }

        // ── category ──────────────────────────────────
        if (session.state === "category") {
          const cat = categories.find((c) => c.id === session.categoryId);
          if (!cat) { sessions[jid] = { state: "main" }; await sendMainMenu(sock, jid); continue; }

          if (raw === "0" || raw === "00" || input === "menu") {
            sessions[jid] = { state: "main" };
            await sendMainMenu(sock, jid);
            continue;
          }

          const n = parseInt(raw);
          if (isNaN(n)) { await sendCategoryMenu(sock, jid, cat.id); continue; }

          if (n === cat.tools.length + 1) {
            sessions[jid] = { state: "main" };
            await sendMainMenu(sock, jid);
          } else if (cat.tools[n - 1]) {
            const tool = cat.tools[n - 1];
            sessions[jid] = { state: "tool", categoryId: cat.id, toolId: tool.id };
            await sendToolMessage(sock, jid, tool.id);
          } else {
            await sendCategoryMenu(sock, jid, cat.id);
          }
          continue;
        }

        // ── tool ──────────────────────────────────────
        if (session.state === "tool") {
          if (raw === "0") {
            sessions[jid] = { state: "category", categoryId: session.categoryId };
            await sendCategoryMenu(sock, jid, session.categoryId);
          } else if (raw === "00" || input === "menu") {
            sessions[jid] = { state: "main" };
            await sendMainMenu(sock, jid);
          } else {
            await sock.sendMessage(jid, {
              text: `_Reply *0* to go back\nReply *00* for Main Menu_`,
            });
          }
          continue;
        }

        // fallback
        sessions[jid] = { state: "main" };
        await sendWelcome(sock, jid);

      } catch (err) {
        console.error(`❌ [${jid}]`, err.message);
      }
    }
  });
}

startBot();
