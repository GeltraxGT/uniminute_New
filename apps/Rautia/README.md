# Rautia

A website about the Rautia people — their history, lives, beliefs and
needs — plus the community meetings, with an admin portal to keep them
up to date. React + Vite + TypeScript, frontend only.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

Public site: `/` — Admin portal: `/#/admin` (demo passcode `rautia2026`,
change it with `VITE_ADMIN_PASSCODE`).

**Languages:** the public site reads in English, Hindi (हिन्दी) and Odia
(ଓଡ଼ିଆ) — switch from the top bar; the choice is remembered. The
story, prayer points, festivals, facts, navigation, dates and countdown
all translate. Meeting titles and summaries stay exactly as the admin
typed them, in every language. The admin portal itself stays in English.

## What is inside

- **Public site** — History, Lives, Beliefs (with the four festivals),
  Needs, Prayer Points, the next meeting with a live countdown, past
  meetings, and a photo/video gallery. The story text was supplied by
  the site owner; the two images are illustrations, not photographs of
  named people. A **From Wikipedia** section carries the full Wikipedia
  article as given — the Raut (caste) note, the Religions / Languages /
  Country / Original state facts, the introduction, History (1812 revolt
  and the tea-garden migration), Present circumstances (clan marriage
  rules), Official classification (OBC listing and the 2016 ST-list
  recommendation), the eight references and the categories — in all
  three languages.
- **Admin portal** — passcode gate, dashboard (next meeting, counts),
  Meetings (add / edit / delete: title, date & time, location, what was
  spoken about, what the next meeting can talk about, attach photos),
  Photos & videos (drag-and-drop upload, delete), and a How-it-works
  page explaining the storage.
- **Motion** — one authored entrance per section (fade + 14px lift),
  a slow settle on the hero image, press feedback on buttons, and a
  live countdown. Reduced-motion is respected throughout.

## How it works (MongoDB + Cloudinary)

The data layer (`src/services/store.ts`) is shaped exactly like the
real backend, so connecting it changes storage, not screens:

- **Meetings → MongoDB**, collection `meetings`. One document per
  meeting: `title`, `date`, `location`, `summary`, `nextTopics[]`,
  `mediaIds[]`. See the Admin → How it works tab for the JSON shape.
- **Photos & videos → Cloudinary.** The admin uploads straight to
  Cloudinary with an unsigned upload preset; the returned URL is what
  the site shows.

Today, with no keys set, the site runs in **local demo mode**: meetings
and uploads are saved in the browser (localStorage). To go live:

1. Create an unsigned upload preset in Cloudinary → Settings → Upload.
2. Copy `.env.example` to `.env` and set
   `VITE_CLOUDINARY_CLOUD_NAME` + `VITE_CLOUDINARY_UPLOAD_PRESET`.
3. Optional: set `VITE_API_URL` to a small API that reads/writes the
   `meetings` and `media` collections, and the site reads from MongoDB.

## Design

The public site follows the Oui Will language (see `DESIGN.md`): monochrome
(white `#FFFFFF`, ink `#111111`, grey `#8A8A8A`, hairlines `#E5E5E5`, black
footer), a full-screen pinned hero with a tunnel of concentric rings and a
bold **Rautia People** headline, serif section titles, word-by-word lead
reveals on scroll, and text-link calls to action — no filled buttons, no
glass pills. The admin portal keeps the warm-paper Liquid Glass look
(Fraunces display type with Inter body, terracotta + deep green + gold).
Responsive from phone (390px) to desktop.
