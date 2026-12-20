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

Serve `dist/` at the website root. Configure the host to serve `index.html` for frontend routes such as `/packages`, `/booking`, and `/admin`.

Route `/api/*` to the Hikka Divers Express backend on the same public origin before applying the frontend fallback. The booking form and admin screens use the backend for submissions and session cookies. See the [full-stack project](https://github.com/Winsara-Ja/hikka-divers-site) for backend setup.

## Edit and check

- `src/Home.jsx` assembles the homepage sections in `src/sections/`.
- `stage.js` controls scroll transitions.
- `src/dive-catalog.js` contains packages, prices, and locations.
- `src/translations.js` contains the Russian and German copy.

Run `npm run check:site` or `npm run check:languages` against the running site and API. The default address is `http://127.0.0.1:4174`. Set `SITE_URL` to use a different address. Install Chromium with `npx playwright-core install chromium` or supply an installed browser with `CHROMIUM_PATH`.
