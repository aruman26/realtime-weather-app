const http = require("http");
const fs = require("fs");
const path = require("path");

process.loadEnvFile(path.join(__dirname, ".env"));
const KEY = process.env.OPENWEATHER_API_KEY;
const PORT = process.env.PORT || 3000;

if (!KEY || KEY === "your_api_key_here") {
  console.error("Set OPENWEATHER_API_KEY in .env first.");
  process.exit(1);
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(fs.readFileSync(path.join(__dirname, "index.html")));
  }

  const endpoint = { "/api/weather": "weather", "/api/forecast": "forecast" }[url.pathname];
  if (!endpoint) { res.statusCode = 404; return res.end("Not found"); }

  try {
    const q = url.searchParams.get("q") || "";
    const upstream = await fetch(
      `https://api.openweathermap.org/data/2.5/${endpoint}?q=${encodeURIComponent(q)}&units=metric&appid=${KEY}`
    );
    res.statusCode = upstream.status === 401 ? 502 : upstream.status;
    res.setHeader("Content-Type", "application/json");
    res.end(await upstream.text());
  } catch {
    res.statusCode = 502;
    res.end(JSON.stringify({ message: "Weather service unreachable." }));
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
