import { useEffect, useState } from "react";
import { getWeather } from "./api.js";
import Icon from "./Icon.jsx";

const DEFAULT_CITY = "Mumbai";

const ERRORS = {
  "not-found": "City not found. Check the spelling and try again.",
  "invalid-key": "The weather API key is missing or invalid.",
  "rate-limit": "Too many requests. Try again in a minute.",
  network: "Network error. Check your connection.",
  server: "The weather service is unavailable right now.",
};

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage can be blocked, the app still works without it
  }
}

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [updated, setUpdated] = useState(null);
  const [input, setInput] = useState("");
  const [fahrenheit, setFahrenheit] = useState(() => read("unit", "C") === "F");
  const [counts, setCounts] = useState(() => read("searches", {}));

  async function load(city, countSearch = false) {
    setLoading(true);
    setMessage("");
    try {
      const result = await getWeather(city);
      setData(result);
      setUpdated(new Date());
      write("lastCity", result.now.name);
      if (countSearch) {
        const next = { ...counts, [result.now.name]: (counts[result.now.name] || 0) + 1 };
        setCounts(next);
        write("searches", next);
      }
    } catch (err) {
      setMessage(ERRORS[err.kind] || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(read("lastCity", DEFAULT_CITY));
  }, []); // eslint-disable-line

  function toggleUnit() {
    const next = !fahrenheit;
    setFahrenheit(next);
    write("unit", next ? "F" : "C");
  }

  function submit(e) {
    e.preventDefault();
    if (!input.trim()) return;
    load(input, true);
    setInput("");
  }

  const deg = (c) => Math.round(fahrenheit ? (c * 9) / 5 + 32 : c) + "°";
  const degUnit = (c) => deg(c) + (fahrenheit ? "F" : "C");
  const frequent = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name]) => name);
  const now = data?.now;

  return (
    <main className="app">
      <header>
        <div>
          <h1>Realtime Weather</h1>
          <p className="tagline">Current local conditions</p>
        </div>
        {updated && (
          <div className="updated">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            <span>
              Last updated: {updated.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}
            </span>
            <button onClick={() => load(now.name)} disabled={loading} aria-label="Refresh">
              <svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4" /></svg>
            </button>
          </div>
        )}
      </header>

      <form onSubmit={submit} autoComplete="off">
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search city, e.g. Mumbai" />
        </div>
        <button type="submit" disabled={loading}>Search</button>
      </form>

      {frequent.length > 0 && (
        <nav className="popular">
          <span>FREQUENTLY SEARCHED</span>
          {frequent.map((name) => (
            <button key={name} className={name === now?.name ? "on" : ""} onClick={() => load(name, true)}>
              {name}
            </button>
          ))}
        </nav>
      )}

      <p className="message" role="status">{loading ? "Loading..." : message}</p>

      {now && (
        <>
          <section className="current">
            <div className="main">
              <div className="top">
                <h2 className="city">{now.name}, {now.sys.country}</h2>
                <div className="unit">
                  <span className={fahrenheit ? "" : "on"}>°C</span>
                  <button className="switch" role="switch" aria-checked={fahrenheit} aria-label="Use Fahrenheit" onClick={toggleUnit} />
                  <span className={fahrenheit ? "on" : ""}>°F</span>
                </div>
              </div>
              <p className="temp">{degUnit(now.main.temp)}</p>
              <p className="cond">
                <span><Icon id={now.weather[0].id} /></span>
                <span><b>{now.weather[0].main}</b> · Feels like {degUnit(now.main.feels_like)}</span>
              </p>
            </div>
            <dl>
              <div><dt>Min</dt><dd>{degUnit(now.main.temp_min)}</dd></div>
              <div><dt>Max</dt><dd>{degUnit(now.main.temp_max)}</dd></div>
              <div><dt>Humidity</dt><dd>{now.main.humidity}%</dd></div>
              <div><dt>Wind</dt><dd>{now.wind.speed.toFixed(1)} m/s</dd></div>
            </dl>
          </section>

          <section className="forecast" aria-label="Five day forecast">
            {data.days.map((d) => (
              <article className="day" key={d.key}>
                <span className="day-name">
                  {new Date(d.key + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}
                </span>
                <Icon id={d.id} />
                <span className="day-hi">{deg(d.max)}</span>
                <span className="day-lo">{deg(d.min)}</span>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
