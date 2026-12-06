module.exports = async (req, res) => {
  const q = req.query.q || "";
  try {
    const r = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(q)}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`
    );
    res.status(r.status === 401 ? 502 : r.status).json(await r.json());
  } catch {
    res.status(502).json({ message: "Weather service unreachable." });
  }
};
