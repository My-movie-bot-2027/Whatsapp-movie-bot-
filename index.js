require("dotenv").config();
const os = require("os");

const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: "8.8/10",
    category: "Sci-Fi",
    cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    sinhalaPlot: "සිහින ඇතුළට ගිහින් රහස් සොරකම් කරන කණ්ඩායමක කතාව."
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: "8.7/10",
    category: "Adventure",
    cast: "Matthew McConaughey, Anne Hathaway",
    sinhalaPlot: "මිනිස් වර්ගයා බේරාගන්න අලුත් ග්‍රහලෝකයක් සොයා යන අභ්‍යවකාශ ගමන."
  }
];

function getSystemStats() {
  const totalMemMB = (os.totalmem() / 1024 / 1024).toFixed(0);
  const freeMemMB = (os.freemem() / 1024 / 1024).toFixed(0);
  const uptimeSec = Math.floor(process.uptime());
  return `Runtime: ${uptimeSec}s | RAM Free: ${freeMemMB}/${totalMemMB} MB`;
}

function handleMessage(input) {
  const text = (input || "").trim().toLowerCase();

  if (text === "menu" || text === "hi" || text === "start") {
    return [
      "🎬 *Movie Bot Menu*",
      "1. List movies (`list`)",
      "2. Search movie (`search inception`)",
      "3. Bot stats (`stats`)",
      getSystemStats()
    ].join("\n");
  }

  if (text === "list") {
    return movies
      .map((m) => `${m.id}. ${m.title} (${m.year}) - ⭐ ${m.rating}`)
      .join("\n");
  }

  if (text.startsWith("search ")) {
    const query = text.replace("search ", "").trim();
    const found = movies.filter((m) => m.title.toLowerCase().includes(query));
    if (!found.length) return "Movie හමු වුණේ නැහැ.";
    return found
      .map(
        (m) =>
          `🎥 *${m.title}* (${m.year})\nCategory: ${m.category}\nRating: ⭐ ${m.rating}\nCast: ${m.cast}\nPlot: ${m.sinhalaPlot}`
      )
      .join("\n\n");
  }

  if (text === "stats") {
    return getSystemStats();
  }

  return "Menu බලන්න `menu` කියලා එවන්න.";
}

console.log(handleMessage("menu"));
