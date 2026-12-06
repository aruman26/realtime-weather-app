# Realtime Weather

Current conditions and a five day forecast for any city, using the OpenWeatherMap API.

## Run locally

1. Copy `.env.example` to `.env` and add your OpenWeatherMap API key.
2. Run `node server.js` and open http://localhost:3000.

The key stays on the server in `.env` and is never sent to the browser.

## Deploy

Hosts with serverless functions (for example Vercel) use the files in `api/`. Set `OPENWEATHER_API_KEY` as an environment variable on the host.
