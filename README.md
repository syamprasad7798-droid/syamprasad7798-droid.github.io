# Telugu Global Business Forum website

React and Vite site for the Telugu Global Business Forum (TGBF). The official address is https://teluguglobalbusinessforum.com. Every push to `main` deploys there through Vercel, and to GitHub Pages as a copy whose canonical links point at the official address. The .org domain, the www versions and the old tgbf-swart.vercel.app address all redirect to the .com.

Use Node 24 and pnpm. Run `pnpm install`, then `pnpm dev` for development. To review the production build, run `pnpm build` followed by `pnpm preview`.

## How it fits together

- Each page has an `index.html` shell with its title, description and share tags. `src/routes.json` maps each path to a component in `src/pages/`.
- `pnpm build` builds the site, then `scripts/prerender.mjs` renders every page's content into its HTML (so search engines, link previews and visitors without JavaScript see it) and writes `sitemap.xml` and `robots.txt`.
- Committees, events and sponsorship details live in `src/committees.json`, `src/events.json` and `src/sponsorship.json`.
- `vercel.json` sets redirects (trailing slashes and old addresses), security headers and caching.

## Forms

Forms prepare an email draft to the address in `src/site.js`, which the visitor sends from their own email app. To collect submissions directly, set `FORM_ENDPOINT` (and `FORM_KEY` for Web3Forms) in `src/site.js`; the email draft stays as a fallback if the service fails.
