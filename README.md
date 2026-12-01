# Hassan Ali | Portfolio

My personal portfolio website, built to show my work as a web developer. It's a single-page, fully responsive site with a dark theme, a grid-lines hero, and smooth animations.

**Live site:** [YOUR-PORTFOLIO-LINK.vercel.app](https://portfolio-hassan-chi.vercel.app/)

## Sections

- **Hero**: intro with a grid-lines background and call-to-action buttons
- **Marquee**: a looping ribbon of my tech stack
- **Projects**: cards for my live projects, each linking to its deployed site
- **About**: short bio next to a code-window card
- **Contact**: email, LinkedIn, and GitHub links

## Features

- Sticky navbar with a scroll progress bar
- Mobile burger menu with a circular reveal animation
- Loading screen when the site first opens
- Fade-in animations as sections scroll into view
- Staggered hero animation on page load
- Responsive layout, designed mobile-first
- Colors defined once in a theme file, so the whole site stays consistent
- Custom favicon and link preview (Open Graph) image

## Projects featured

- [Finance Dashboard](https://finance-dashboard-hassan.vercel.app/): track income and expenses with filters and sorting
- [Movie Explorer](https://movie-explorer-hassan.vercel.app/search): search movies and series, view details, and save favorites
- [ProfileFinder](https://git-hub-user-search-app-virid.vercel.app/): search any GitHub username and view their profile

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Motion (animations)
- Lucide React (icons)

## Getting started

### Prerequisites

Install [Node.js](https://nodejs.org/) 20 or newer.

### Installation

```bash
git clone https://github.com/ShortCodes19/portfolio.git
cd portfolio
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Create a production build

```bash
npm run build
npm start
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx            # page metadata and root layout
│   ├── page.tsx              # all sections of the site
│   ├── globals.css           # theme colors and custom styles
│   ├── icon.svg              # favicon
│   └── opengraph-image.png   # link preview image
├── components/
│   ├── Navbar.tsx            # navbar and burger menu
│   ├── ScrollProgress.tsx    # scroll progress bar
│   ├── Marquee.tsx           # looping tech stack ribbon
│   ├── FadeIn.tsx            # fade-in on scroll wrapper
│   ├── Loader.tsx            # loading screen
│   └── AboutVisual.tsx       # code-window card in the About section
└── constants/
    └── data.ts               # projects and contact info
public/                       # project screenshots
```

## Customizing

- **Colors:** edit the `@theme` block in `src/app/globals.css`
- **Projects and contact links:** edit `src/constants/data.ts`
- **Page title and description:** edit `metadata` in `src/app/layout.tsx`

## Deployment

Deployed on [Vercel](https://vercel.com/). Every push to `main` triggers a new deployment automatically. No environment variables are needed.

## Contact

- Email: jumak4863@gmail.com
- LinkedIn: [Hassan Ali](https://www.linkedin.com/in/hassan-ali-b0379028a/)
- GitHub: [ShortCodes19](https://github.com/ShortCodes19)
