# NovaEdge Digital — Next.js Four-Page Website

A responsive four-page website for a small digital services studio, built with
the **Next.js App Router**. This project was created as the **Module 27
assignment** for Ostad's *Full Stack Web Development with Python, Django &
React* course.

**Author:** Utsho Roy

## Pages

| Route       | Page     | Contents                                                                 |
| ----------- | -------- | ------------------------------------------------------------------------ |
| `/`         | Home     | Hero section with image, service highlights, stats and a call to action |
| `/about`    | About    | Our story, values and team members                                       |
| `/services` | Services | Six services with details and pricing, plus our working process          |
| `/contact`  | Contact  | Contact information and a validated contact form                         |

## Features (mapped to the assignment requirements)

- **Next.js App Router** — file-based routing with the `app/` directory:
  `app/page.js`, `app/about/page.js`, `app/services/page.js` and
  `app/contact/page.js`.
- **Shared layout** — `app/layout.js` renders the same `Navbar` and `Footer`
  components (`components/Navbar.js`, `components/Footer.js`) on every page.
- **Active-link highlighting** — the Navbar is a client component that uses
  `usePathname()` from `next/navigation` to highlight the link for the current
  page (blue, bold, underlined, with `aria-current="page"`).
- **Client-side navigation** — all internal links use `next/link`, so page
  changes happen without a full reload.
- **Metadata API** — a default title/description with a title template is set
  in `app/layout.js`, and every page exports its own `metadata` object with a
  page-specific title and description (visible in the browser tab and used by
  search engines).
- **`next/image`** — the Home and About pages use the `Image` component with
  local SVG illustrations from `public/` (`hero.svg`, `about.svg`), with
  explicit width/height so the layout does not shift while they load. The
  images use the `unoptimized` prop because SVGs are already scalable vector
  files and do not need raster resizing; this also avoids enabling
  `dangerouslyAllowSVG` in the image optimizer config. No external image URLs
  are used, so nothing can break if a third-party host goes down.
- **Responsive styling** — plain CSS in `app/globals.css` (no UI library):
  multi-column grids on desktop collapse to two and then one column on
  tablets/phones, and the navigation becomes a hamburger menu below 720px.
- **Contact form with validation** — `components/ContactForm.js` validates the
  name, email format and message length on the client, shows inline error
  messages, and displays a success message on a valid submit. It is a
  front-end demo: there is no backend yet, so nothing is actually sent. In
  production the submit handler would POST to an API route (e.g.
  `app/api/contact/route.js`) or a form service.

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- Plain JavaScript (no TypeScript) and plain CSS
- Node.js 20.9 or newer

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.
Edits to any page or component reload automatically.

Build and run the production version:

```bash
npm run build
npm start
```

## Project Structure

```
nextjs-four-page-website/
├── app/
│   ├── layout.js          # Root layout: shared Navbar + Footer, default metadata
│   ├── globals.css        # All global / responsive styles
│   ├── page.js            # Home page (/)
│   ├── about/
│   │   └── page.js        # About page (/about)
│   ├── services/
│   │   └── page.js        # Services page (/services)
│   └── contact/
│       └── page.js        # Contact page (/contact)
├── components/
│   ├── Navbar.js          # Client component: navigation + active-link highlight
│   ├── Footer.js          # Shared footer
│   └── ContactForm.js     # Client component: validated contact form
├── public/
│   ├── hero.svg           # Home hero illustration (local, used via next/image)
│   └── about.svg          # About page illustration (local, used via next/image)
├── next.config.mjs        # Next.js configuration
├── jsconfig.json          # "@/*" import alias
├── package.json           # Dependencies and dev/build/start scripts
└── README.md
```

## Author

**Utsho Roy** — Ostad *Full Stack Web Development with Python, Django & React*,
Module 27 assignment.
