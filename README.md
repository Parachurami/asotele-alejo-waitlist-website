# Àsótèlè-Àlèjó — Premiere Waitlist

Single-page waitlist for the premiere screening of *Àsótèlè-Àlèjó: Prophecies of a Stranger*.
Guests register with their name and email, the backend emails them a confirmation, and a modal
shows their QR entry pass with a download button. The trailer plays muted behind the page with a
custom pause/play control.

Built with Next.js 16, React 19 and Tailwind CSS 4, exported as static files.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend for registrations. Defaults to `http://localhost:8000`. |
| `NEXT_PUBLIC_QR_BASE_URL` | Backend for QR code downloads. Defaults to `https://events.juniordev.net`. |
| `NEXT_PUBLIC_TRAILER_YOUTUBE_ID` | YouTube video ID for the background trailer. |
| `NEXT_PUBLIC_TRAILER_SRC` | Or a direct `.mp4` URL (e.g. put `trailer.mp4` in `public/` and use `/trailer.mp4`). |
| `NEXT_PUBLIC_SITE_URL` | Public URL of this site, used for social preview images. |

Set one trailer option. With neither set, the page shows an animated backdrop built from the key art.
Screening date, time, venue and the countdown target live in `src/lib/site.ts`.

## Deploy

```bash
npm run build   # outputs static files to out/
```

Upload `out/` to any static host (Vercel, Netlify, Cloudflare Pages, or Nginx).

## Backend requirements

The page calls `POST {API_BASE_URL}/api/v1/users` from the browser, so the Go backend must allow
this site's origin in its CORS settings (`go-chi/cors`, `AllowedOrigins`). The QR download fetches
the image from `/qr/...`; that route also needs CORS for a one-click download, otherwise the button
falls back to opening the image in a new tab.

## Structure

```
src/
  app/            layout, page (composes components only), global styles
  components/
    hero/         header, badge, logo, countdown, event details
    trailer/      background trailer (YouTube / hosted / ambient) and pause control
    waitlist/     form, success modal, QR pass
  lib/            site config, API client, download helper, YouTube API loader
```
