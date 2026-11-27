# KBN College (Autonomous), Vijayawada — Website

Next.js (App Router) + Tailwind CSS v4 + Framer Motion + Lenis smooth scroll + next-themes.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Structure
- `app/layout.jsx` – fonts, SEO metadata, JSON-LD, providers
- `app/page.jsx` – home page (section order)
- `app/globals.css` – theme colours, glass utilities, animations
- `lib/data.js` – ALL content (edit text, links, images here)
- `components/` – Navbar, Hero, Cursor, Effects (reveal, counters, tilt, magnetic, marquee, parallax), section components

## Features
Floating glass navbar (hides on scroll down), light/dark mode with circular reveal, custom cursor with labels,
preloader, scroll progress bar, Lenis smooth scrolling, parallax hero with mouse spotlight & floating glass cards,
animated counters, 3D tilt + spotlight cards, pinned horizontal timeline (desktop), bento campus grid,
recruiter marquee, masonry gallery with lightbox, FAQ accordion, magnetic buttons, WhatsApp & back-to-top buttons.
Fully responsive for mobile, tablet and desktop; respects `prefers-reduced-motion`.

Images are loaded from www.kbncollege.ac.in. For production, download them into `/public/images` and update `IMG` in `lib/data.js`.
