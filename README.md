<p align="center">
  <a href="https://zentalogic.com">
    <img src="public/og-image.png" alt="Zentalogic, software that runs your business" width="720" />
  </a>
</p>

# Zentalogic

The website of Zentalogic, a software company in Sri Lanka that builds websites, management systems and learning platforms.

Live at [zentalogic.com](https://zentalogic.com)

## Features

- Product demos that visitors can use: gym management, learning platform, Paadam and portfolio
- Live projects, each linked to the running site
- Interactive CI/CD pipeline demo, including a failed test
- Project planner that writes a ready to send WhatsApp message
- Chat assistant with instant answers and WhatsApp handoff
- Responsive layout, keyboard support and reduced motion support

## Tech stack

| Part | Tools |
|---|---|
| Interface | React 19, TypeScript |
| Build | Vite 8 |
| Styling | Plain CSS, self-hosted Funnel fonts |
| Hosting | Vercel |

The site is fully static. It has no backend, database or tracking, and React is the only runtime library.

## Getting started

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/chala2001/zentalogic.git
cd zentalogic
npm install
npm run dev
```

Open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds to `dist` |
| `npm run preview` | Serves the production build locally |

## Project structure

```text
public/            Icons, share image and web manifest
src/
  components/      Page sections and shared parts
  demos/           Interactive product demos
  assets/          Project screenshots
  answers.ts       FAQ content
  assistant.ts     Chat assistant topics and replies
  config.ts        WhatsApp link
  styles.css       Site styles
vercel.json        Headers and redirects
```

## Updating content

| To change | Edit |
|---|---|
| WhatsApp number | `src/config.ts` and `index.html` |
| Questions and answers | `src/answers.ts` |
| Chat replies | `src/assistant.ts` |
| Live projects | `src/components/Work.tsx` |
| Services | `src/components/Services.tsx` |

## Deployment

Every push to `main` is built and deployed by Vercel.

## Contact

Have a project in mind? [Start here](https://zentalogic.com/#start).

© Zentalogic. All rights reserved.
