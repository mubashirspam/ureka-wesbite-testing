# Agenflow – Next.js clone

Pixel-matched rebuild of the Agenflow digital-agency homepage in **Next.js (App Router) + TypeScript + Tailwind CSS v4**.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Structure

- `app/globals.css` – design tokens (colours, responsive type & spacing scale, keyframes) and base element styles
- `app/layout.tsx` – fonts (self-hosted Boldonse, DM Sans, Playfair Display)
- `app/page.tsx` – homepage composed of section components
- Pages: `/about-us`, `/services` + `/services/[slug]`, `/project` + `/projects/[slug]`, `/blogs` + `/blogs/[slug]`, `/contact`, `/privacy`, `/terms`, and `app/not-found.tsx` (404)
- `lib/content.ts` – projects, services and blog posts (titles, images, full article bodies); `lib/legal.ts` – privacy/terms copy
- `components/` – homepage sections; `components/sections/` – sections of the other pages; one file per section (`Navbar`, `Hero`, `About`, `Tickers`, `Services`, `Portfolio`, `Testimonials`, `Banner`, `Pricing`, `Faq`, `Cta`, `Footer`)
- `components/ui/` – `Button`, `RollLink`, `SectionLabel`, `Ticker`, `Split` (letter flip-in)
- `components/RevealObserver.tsx` – adds `data-inview` for scroll-triggered animations
- `components/ClipPaths.tsx` – SVG clip-paths for stickers, folder tabs, scalloped cards
- `public/images/` – all illustrations & photos

Breakpoints mirror the original: `max-tab` (≤991px), `max-mobl` (≤767px), `max-mob` (≤479px), `xl2` (≥1440px).
