const API = "https://api.openweathermap.org/data/2.5";

function fail(kind) {
  const err = new Error(kind);
  err.kind = kind;
  return err;
}

async function get(path, city, key) {
  let res;
  try {
    res = await fetch(`${API}/${path}?q=${encodeURIComponent(city)}&units=metric&appid=${encodeURIComponent(key)}`);
  } catch {
    throw fail("network");
  }
  if (res.status === 404) throw fail("not-found");
  if (res.status === 401) throw fail("invalid-key");
  if (res.status === 429) throw fail("rate-limit");
  if (!res.ok) throw fail("server");
  return res.json();
}

function dailyForecast(list, offset) {
  const days = {};
  for (const e of list) {
    const local = new Date((e.dt + offset) * 1000);
    const key = local.toISOString().slice(0, 10);
    const d = (days[key] ??= { key, min: Infinity, max: -Infinity, id: e.weather[0].id, gap: 24 });
    d.min = Math.min(d.min, e.main.temp_min);
    d.max = Math.max(d.max, e.main.temp_max);
    const gap = Math.abs(local.getUTCHours() - 12);
    if (gap < d.gap) {
      d.gap = gap;
      d.id = e.weather[0].id;
    }
  }
  return Object.values(days).slice(1, 6);
}

export async function getWeather(city) {
  const key = (import.meta.env.VITE_OPENWEATHER_API_KEY || "").trim();
  if (!key) throw fail("invalid-key");
  const q = city.trim();
  const [now, forecast] = await Promise.all([get("weather", q, key), get("forecast", q, key)]);
  return { now, days: dailyForecast(forecast.list, forecast.city.timezone) };
}
