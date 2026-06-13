const categories = [
  {
    id: "pdf",
    emoji: "📄",
    title: "PDF Tools",
    description: "Merge, split, convert & more",
    tools: [
      { id: "pdf_merger",    title: "PDF Merger",     description: "Combine multiple PDFs into one clean file",  url: "https://pdf-merger-ebon.vercel.app" },
      { id: "pdf_splitter",  title: "PDF Splitter",   description: "Split any PDF into separate parts",          url: "https://pdf-splitter-tool-opal.vercel.app" },
      { id: "pdf_watermark", title: "PDF Watermark",  description: "Stamp any text or image onto your PDF",      url: "https://pdf-watermark-tool.vercel.app" },
      { id: "pdf_to_image",  title: "PDF to Image",   description: "Export every PDF page as PNG or JPEG",       url: "https://pdf-to-image-converter-rosy.vercel.app" },
      { id: "file_to_pdf",   title: "File to PDF",    description: "Convert any file type straight to PDF",      url: "https://all-file-types-to-pdf-convert.vercel.app" },
      { id: "cam_to_pdf",    title: "Camera to PDF",  description: "Scan physical documents & save as PDF",      url: "https://camera-to-pdf-note-collection-tool.vercel.app" },
    ],
  },
  {
    id: "media",
    emoji: "🎨",
    title: "Media & Files",
    description: "Download, compress & create",
    tools: [
      { id: "img_compress", title: "Image Compressor",     description: "Shrink image size without losing quality",    url: "https://image-compressior.vercel.app" },
      { id: "gif_creator",  title: "GIF Creator",          description: "Turn images or video frames into GIFs",       url: "https://gif-creator-zeta.vercel.app" },
      { id: "tiktok_dl",    title: "TikTok Downloader",    description: "Download TikTok videos without watermark",    url: "https://tiktok-downloder.vercel.app" },
      { id: "insta_dl",     title: "Instagram Downloader", description: "Save Instagram videos & reels in HD",         url: "https://instagram-dowloder.vercel.app" },
      { id: "fb_dl",        title: "Facebook Downloader",  description: "Download Facebook videos instantly",          url: "https://facebook-downloder.vercel.app" },
    ],
  },
  {
    id: "utility",
    emoji: "🔧",
    title: "Utility Tools",
    description: "Everyday useful tools",
    tools: [
      { id: "qr_gen",     title: "QR Generator",       description: "Turn any text or link into a QR code",        url: "https://text-to-qr-code-eta.vercel.app" },
      { id: "tts",        title: "Text to Speech",     description: "Microsoft Edge TTS — natural voice output",   url: "https://text-to-speech-teal-eight.vercel.app" },
      { id: "currency",   title: "Currency Converter", description: "Live exchange rates for every currency",      url: "https://currency-converter-taupe-beta.vercel.app" },
      { id: "pass_gen",   title: "Password Generator", description: "Generate strong secure passwords instantly",  url: "https://password-generator-two-sand.vercel.app" },
      { id: "expense",    title: "Expense Tracker",    description: "Log and track your daily spending",           url: "https://expense-tracker-one-nu-71.vercel.app" },
      { id: "countdown",  title: "Countdown Timer",    description: "Set a countdown for any event or deadline",   url: "https://countdown-timer-mocha-nine.vercel.app" },
      { id: "attendance", title: "Attendance Tracker", description: "Monitor your study or class attendance",      url: "https://attendance-web-app-sage.vercel.app" },
    ],
  },
  {
    id: "osint",
    emoji: "🌐",
    title: "Web & OSINT",
    description: "Power tools for the web",
    tools: [
      { id: "dorklab",     title: "DorkLab",           description: "Advanced Google Dorking & OSINT hub",         url: "https://advance-google-dorking.vercel.app" },
      { id: "anon_sender", title: "Anonymous Sender",  description: "Send messages without revealing your identity", url: "https://annoymous-sender.vercel.app" },
      { id: "filedrop",    title: "FileDrop",          description: "Private encrypted file sharing with expiry",  url: "https://file-drop-pyhl.vercel.app" },
    ],
  },
  {
    id: "drive",
    emoji: "☁️",
    title: "Drive Tools",
    description: "Google Drive utilities",
    tools: [
      { id: "d2d", title: "D2D Uploader", description: "Transfer massive data between Drive links in seconds", url: "https://drive-to-drive-uploader.vercel.app" },
    ],
  },
  {
    id: "games",
    emoji: "🎮",
    title: "Games",
    description: "Fun stuff built from scratch",
    tools: [
      { id: "would_rather", title: "Would You Rather", description: "Face hilarious dilemmas & unlock achievements", url: "https://would-you-rather-khaki.vercel.app" },
      { id: "snake_game",   title: "Snake Game",       description: "Classic Gun Water Snake Game",                 url: "https://gun-water-snake-game.vercel.app" },
      { id: "dice",         title: "Dice Roller",      description: "Roll the dice — simple & satisfying",          url: "https://rolling-dice-simulater.vercel.app" },
      { id: "guess_game",   title: "Guess Game",       description: "Guess the perfect number challenge",           url: "https://the-perfect-guess-game.vercel.app" },
    ],
  },
  {
    id: "portfolio",
    emoji: "👤",
    title: "Portfolio",
    description: "Who built all this?",
    tools: [
      { id: "dev_portfolio",  title: "Dev Portfolio",  description: "Full developer portfolio & project showcase", url: "https://umar-j-portfolio-web.vercel.app" },
      { id: "acca_portfolio", title: "ACCA Portfolio", description: "Accounting & finance professional profile",   url: "https://accounting-portfolio-teal.vercel.app" },
    ],
  },
];

const moreProjects = [
  { title: "Jarvis AI",           description: "Python voice assistant inspired by JARVIS" },
  { title: "Pinterest Downloader",description: "Flask-based Pinterest media downloader" },
  { title: "YTGrab",              description: "Local YouTube video & audio downloader" },
  { title: "RootChat",            description: "Full WhatsApp-style chat app for a closed group" },
  { title: "APEX WhatsApp Bot",   description: "AI-powered WhatsApp bot with 60+ commands" },
  { title: "SnapNotes",           description: "Camera-to-PDF scanner Android app" },
  { title: "Document Reader",     description: "Personal document reader Android app" },
  { title: "Arsenal Bot",         description: "Personal Telegram command center — 24 live tools" },
  { title: "LinkLock Extension",  description: "Chrome extension to block distracting websites" },
];

module.exports = { categories, moreProjects };
