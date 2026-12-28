# Timeline travel film (React)

Turns a Google Timeline export into an animated travel map video. Everything runs in the browser: no server, database or API key.

## Run it

You need [Node.js](https://nodejs.org) 24.15 or newer (the current LTS download is fine).

```
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm test` | Tests for reading files, finding trips and hiding home |
| `npm run build` | Makes the finished website in `dist/` |
| `npm run preview` | Serves `dist/` on your computer |

## Put it online

Run `npm run build`, then upload the **contents of `dist/`** to any static host. On Netlify, drag the `dist` folder onto https://app.netlify.com/drop. For Vercel, Netlify or Cloudflare Pages connected to Git, use build command `npm run build` and output folder `dist`.

## Where things are

| Path | What it does |
| --- | --- |
| `src/App.jsx` | State: imported file, year, mode, chosen trips and day |
| `src/components/` | Screen parts: import, player, trip list, calendar, options, save, help |
| `src/lib/engine.js` | Reads Timeline files, finds trips and days, draws each frame |
| `src/lib/player.js` | Playback, map loading and video recording |
| `src/lib/streets.js` | OpenFreeMap street map for Days; map colours are in `STYLE` |
| `src/lib/demo.js` | The made-up sample year |
| `src/styles.css` | Page colours and layout |
| `public/tiles/` | NASA satellite map |

Route colours are `COLORS` at the top of `engine.js`.

## Privacy

Timeline files are read in the visitor's browser and never stored; only film options are remembered. The built page has a security policy (in `vite.config.js`) that lets it contact only your site and tiles.openfreemap.org. OpenFreeMap sees the visitor's internet address and the area shown in Days. If you add analytics or another service, update the policy and the privacy text in `Help.jsx`.

## Credits to keep

NASA Earth Observatory Blue Marble via FreeTiler; GeoNames city names (CC BY 4.0); OpenFreeMap, OpenMapTiles and OpenStreetMap contributors. The map credit drawn on street-map videos is required by OpenStreetMap's licence.
