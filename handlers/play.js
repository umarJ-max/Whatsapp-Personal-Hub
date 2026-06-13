const D = "━━━━━━━━━━━━━━━━━━━━━";
const BASE = "https://apis.davidcyril.name.ng";

async function handlePlay(sock, jid, query) {
  if (!query) {
    await sock.sendMessage(jid, {
      text:
        `🎵 *Music Player*\n` +
        `${D}\n\n` +
        `Play any song directly in WhatsApp!\n\n` +
        `*How to use:*\n` +
        `  !play shape of you ed sheeran\n` +
        `  !play believer imagine dragons\n` +
        `  !play tere bin wafa\n\n` +
        `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n` +
        `_Type *!play* followed by any song name_`,
    });
    return;
  }

  console.log(`🎵 Play request: "${query}"`);

  // Send searching reaction
  await sock.sendMessage(jid, {
    text: `🔍 _Searching for "*${query}*"..._`,
  });

  let data;
  try {
    const res = await fetch(`${BASE}/play?query=${encodeURIComponent(query)}`);
    const json = await res.json();
    if (!json.status || !json.result?.download_url) throw new Error("no result");
    data = json.result;
  } catch (err) {
    console.error("❌ Play search error:", err.message);
    await sock.sendMessage(jid, {
      text: `🎵 *Music Player*\n${D}\n\n⚠️ Couldn't find that song. Try a different search term.`,
    });
    return;
  }

  try {
    // Send thumbnail + info first
    const thumbRes = await fetch(data.thumbnail);
    const thumbBuf = Buffer.from(await thumbRes.arrayBuffer());

    const caption =
      `🎵 *${data.title}*\n` +
      `${D}\n\n` +
      `⏱️ Duration: ${data.duration}\n` +
      `👁️ Views: ${Number(data.views).toLocaleString()}\n` +
      `📅 Published: ${data.published}\n\n` +
      `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n` +
      `_Downloading audio... 🎧_`;

    await sock.sendMessage(jid, {
      image: thumbBuf,
      caption,
    });

    // Fetch and send audio
    const audioRes = await fetch(data.download_url);
    const audioBuf = Buffer.from(await audioRes.arrayBuffer());

    await sock.sendMessage(jid, {
      audio: audioBuf,
      mimetype: "audio/mpeg",
      fileName: `${data.title}.mp3`,
      ptt: false,
    });

    console.log(`✅ Audio sent: ${data.title}`);

  } catch (err) {
    console.error("❌ Play send error:", err.message);
    await sock.sendMessage(jid, {
      text: `🎵 *Music Player*\n${D}\n\n⚠️ Found the song but failed to send audio. Try again.`,
    });
  }
}

module.exports = { handlePlay };
