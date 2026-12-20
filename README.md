# Hikka Divers frontend

React frontend for the Hikka Divers site. It includes the pinned homepage, package and price catalog, location and contact pages, booking form, language switching, and staff sign-in and inbox screens.

## Build

Use Node.js 24 or later.

```sh
npm ci
npm run build
```

The static output is in `dist/`, including the images and any other assets needed by the browser.

## Serve the site

Run the [Express backend](https://github.com/Winsara-Ja/HikkaDivers-Backend) on port 4175, then run `npm start` here and open [the local preview](http://127.0.0.1:4174/). The frontend host serves the React build and forwards `/api/*` to the backend so booking and staff session cookies use the same browser origin. Set `BACKEND_URL` to use a different local backend.

For Render, the [backend repository’s Blueprint](https://github.com/Winsara-Ja/HikkaDivers-Backend/blob/main/render.yaml) configures both services. The frontend uses `BACKEND_URL` and a server-only `GATEWAY_TOKEN` to forward requests over HTTPS. Render supplies its public hostname. Set `PUBLIC_ORIGIN` to your HTTPS custom domain when you are ready to point the domain at Render.

## Edit and check

- `src/Home.jsx` assembles the homepage sections in `src/sections/`.
- `stage.js` controls scroll transitions.
- `src/dive-catalog.js` contains packages, prices, and locations.
- `src/translations.js` contains the Russian and German copy.

Run `npm run check:site` or `npm run check:languages` against the running site and API. The default address is `http://127.0.0.1:4174`. Set `SITE_URL` to use a different address. Install Chromium with `npx playwright-core install chromium` or supply an installed browser with `CHROMIUM_PATH`.
