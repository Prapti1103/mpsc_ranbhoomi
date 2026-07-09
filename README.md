# MPSC रणभूमी Academy — Website

A full React + Vite website for the academy, built from the posters supplied
(महासंग्राम बॅच २०२६, MPSC रणभूमी English Grammar Batch, अभिनंदन Spoken English
Classes) plus the instructor photo of Pragati Patil.

## Run it locally

You'll need [Node.js](https://nodejs.org) 18+ installed. Then, inside this folder:

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

To build the production version (a `dist/` folder you can upload to any host —
Netlify, Vercel, Hostinger, GoDaddy, etc.):

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

## What's included

- **Home** — hero, subjects covered, why-choose-us, course previews, instructor
  preview, call-to-action
- **Courses** (`/courses`) — all 3 batches as cards, each linking to a detail page
  (`/courses/mahasangram-batch-2026`, `/courses/mpsc-ranbhoomi-english-grammar`,
  `/courses/abhinandan-spoken-english`)
- **Test Series** (`/test-series`) — plan cards (see note below)
- **Demo Lectures** (`/demo-lectures`) — YouTube video grid
- **Notes** (`/notes`) — downloadable demo notes grid
- **About** (`/about`) — academy story + instructor profile
- **Contact** (`/contact`) — working enquiry form + phone/email/Instagram/hours
- Floating WhatsApp button on every page

## Things to double-check / fill in before going live

The source posters didn't include everything a full site needs, so a few
things were filled in sensibly and are flagged here for you to confirm:

1. **Demo lecture videos** — `src/data/lectures.js`. Each entry has an empty
   `youtubeId`. Open your YouTube video, copy the ID from the URL
   (`youtube.com/watch?v=THIS_PART`) and paste it in. Until you do, the card
   shows a "लवकरच उपलब्ध" placeholder instead of a broken player.
2. **Demo notes PDFs** — `src/data/notes.js`. Put your PDF files in a new
   `public/notes/` folder and set each `fileUrl` to `/notes/your-file.pdf`.
3. **Test Series page content** — `src/data/testSeries.js`. The posters only
   mentioned "Mock Test Series" briefly, so this page's structure (test counts,
   subjects, pricing) is a reasonable starting draft — please review and edit.
4. **Email address** — the poster listed `email@psc.com`, which looks like it
   may be a placeholder left over from a template. Please confirm the real
   inbox and update it in `src/components/Footer.jsx` and `src/pages/Contact.jsx`
   (search for `email@psc.com`).
5. **Instagram link** — linked to `instagram.com/ranbhoomi` (the handle shown
   on the poster). Please double-check this is the correct account.
6. **Contact form** — currently opens the visitor's email app with the message
   pre-filled (no backend needed, works immediately). If you'd like it to land
   directly in an inbox or spreadsheet without opening email, wire it to a
   service like [Formspree](https://formspree.io) or a Google Sheet — happy to
   help set that up.
7. **Address / physical location** — not shown on the posters, so the site
   currently just says "महाराष्ट्र, भारत" and describes the batches as online.
   Add a real address in `src/pages/Contact.jsx` if you have a physical center.

## Editing course details

All course content lives in one file: `src/data/courses.js`. Prices, features,
subjects, and descriptions can be edited there without touching any page layout.

## Design notes

- Palette: deep navy + maroon (from the "रणभूमी" battlefield branding) with a
  gold seal accent, echoing the "100% पैसे परत हमी" badge on the posters.
- The rotating gold seal (top of Home hero, About page, Footer) is the site's
  signature recurring element.
- Fonts: Tiro Devanagari Marathi / Playfair Display for headings, Hind / Inter
  for body text — loaded from Google Fonts in `index.html`.
