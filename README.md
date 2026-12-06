# Realtime Weather

Live: https://aruman26.github.io/realtime-weather-app/

Weather app built with React, Vite and the OpenWeatherMap API. Search any city to see the current temperature, feels like, min and max, humidity, wind and sky condition, plus a five day forecast and a °C / °F switch.

## Run locally

```bash
npm install
cp .env.example .env.local
```

Put your OpenWeatherMap API key in `.env.local`:

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Then start the app:

```bash
npm run dev
```

Build and lint: `npm run build`, `npm run lint`.

Note: `.env.local` is gitignored. For GitHub Pages, the key is read from the `VITE_OPENWEATHER_API_KEY` Actions secret.
