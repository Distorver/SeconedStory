# SecondStory

A responsive landing page for a neighbourhood second-hand marketplace. SecondStory helps people discover nearby pre-loved items and pass their own finds on to someone new.

## Screenshots

### Desktop

![SecondStory landing page on desktop](./screenshots/secondstory-desktop.png)

### Mobile

![SecondStory landing page on mobile](./screenshots/secondstory-mobile.png)

## Features

- Responsive layout for desktop and mobile
- Search listings by item, category, condition, or neighbourhood
- Filter listings by category
- Save items and view a favorites-only list
- Sell-item form with required fields and a submission confirmation
- Scroll-triggered reveal animations with reduced-motion support
- Product photography extracted from the supplied design mockup

## Tech stack

- React 18
- Vite
- JavaScript (JSX)
- CSS

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
.
├── index.html
├── public/
│   └── images/       # Images from the supplied design mockup
├── screenshots/      # Desktop and mobile previews
├── src/
│   ├── main.jsx      # React app and marketplace interactions
│   └── styles.css    # Layout, responsive styles, and animations
└── package.json
```

## Demo scope

This project is a front-end demonstration. Search, category filtering, favorites, and the sell-item form work in the browser, but there is no backend, account system, persistent storage, messaging service, or listing publication.
