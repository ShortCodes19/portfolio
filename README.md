# Hassan Ali — Portfolio

A personal portfolio website for **Hassan Ali**, a web developer focused on building fast, clean experiences with React and the Next.js ecosystem. The site introduces Hassan, highlights selected projects, and makes it easy to get in touch.

## Features

- Responsive single-page layout with Hero, Projects, About, and Contact sections
- Animated page entrance, scroll reveals, and scrolling tech marquee
- Project cards with previews, summaries, and technology tags
- Contact links for email, LinkedIn, and GitHub
- Built with the Next.js App Router and Tailwind CSS

## Tech stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Motion](https://motion.dev/) for animation
- [Lucide React](https://lucide.dev/) for icons

## Run locally

### Requirements

- Node.js (LTS recommended)
- npm

### Setup

```bash
git clone https://github.com/ShortCodes19/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The development server reloads as you edit files.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  app/             Next.js page, layout, global styles, and icons
  components/      Navigation, animations, marquee, loader, and visuals
  constants/       Project and contact content
public/            Project preview images and other static assets
```

## Personalize the content

- Update project names, descriptions, links, and technologies in `src/constants/data.ts`.
- Update the introduction, biography, and section content in `src/app/page.tsx`.
- Replace the preview images in `public/` and update their paths in the project data.
- Adjust site-wide styles in `src/app/globals.css` and page metadata in `src/app/layout.tsx`.

## Deploy

This is a Next.js app and can be deployed to [Vercel](https://vercel.com/): import the repository, keep the default Next.js build settings, and deploy. You can also deploy it to another platform that supports Next.js.
