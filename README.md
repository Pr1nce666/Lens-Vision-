# Lens Vision Pro — Marketing Site

Marketing website for **Lens Vision LLC**, a screen protector with an integrated
optical magnification layer. Built with React, TypeScript, Tailwind CSS,
Three.js (via `@react-three/fiber` / `@react-three/drei`), and Framer Motion.

## Pages

- **Home** — hero with a rotatable 3D product mockup, key benefits, and a waitlist signup
- **Product** — the 5-layer optical stack (interactive exploded 3D view) and the 13 magnification strengths
- **Devices** — filterable device → size → strength selector across 676 SKUs (iPhone, Apple Watch, Samsung Galaxy, Galaxy Watch)
- **About** — founder story (Khalid Alzyout, Anwar Owaynat, Ghaleb Alzyout)
- **Contact** — contact form

## Getting started

Requires Node 18+ (Node 22 recommended).

```bash
npm install
npm run dev
```

This starts a local dev server (Vite) at **http://localhost:5173** with hot
reload. Open it in your browser to preview the site — try dragging the 3D
product view on the Home and Product pages, resizing the window to check
mobile responsiveness, and clicking through all five pages.

## Building for production

```bash
npm run build
```

Type-checks the project and outputs a production build to `dist/`. Preview
the production build locally with:

```bash
npm run preview
```

## Deploying

### Vercel (recommended)

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new) — Vercel
   auto-detects the Vite build (`npm run build`, output directory `dist`).
   A `vercel.json` is already included with the SPA rewrite rule so
   client-side routing (`/product`, `/devices`, etc.) works on refresh.
3. Once deployed, add `lensvisionpro.com` as a custom domain in the Vercel
   project settings, then update your GoDaddy DNS (see below).

### Netlify

1. Push this repo to GitHub and import it at
   [app.netlify.com](https://app.netlify.com).
2. Build command: `npm run build`. Publish directory: `dist`.
   A `public/_redirects` file is included for SPA routing.
3. Add `lensvisionpro.com` as a custom domain in Netlify, then update DNS.

### Pointing GoDaddy at Vercel/Netlify

In your GoDaddy DNS settings for `lensvisionpro.com`:

- Add an **A record** for `@` pointing to the IP Vercel/Netlify gives you
  (or use their "apex domain" instructions), **or**
- Add a **CNAME record** for `www` pointing to the `*.vercel.app` or
  `*.netlify.app` URL, and set up a redirect from the apex to `www`.

Both Vercel and Netlify show exact DNS records to add once you attach the
domain in their dashboard — follow those exactly, since the values can
change.

### Hosting directly on GoDaddy

If you'd rather host on GoDaddy directly (cPanel/shared hosting), run
`npm run build` and upload the contents of `dist/` to your `public_html`
folder. Because this is a single-page app, you'll also need to configure
your host to rewrite all unknown routes to `index.html` (e.g. via an
`.htaccess` rewrite rule on Apache) so `/product`, `/devices`, etc. don't
404 on direct load or refresh.

## Tech notes

- The 3D scenes use Three.js's built-in `RoomEnvironment` for reflections
  (generated on-device) rather than fetching an HDRI from a CDN, so the
  product visualizations render reliably with no external network
  dependency.
- The Three.js viewer components are lazy-loaded (`React.lazy`) and split
  into their own bundle chunk, so pages without a 3D scene stay light.
- Device/SKU data lives in `src/data/devices.ts` — add or edit models there
  to update the Devices page and total SKU count everywhere it's displayed.
