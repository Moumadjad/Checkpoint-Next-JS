# Portfolio Website

A personal portfolio built with [Next.js](https://nextjs.org/) (Pages Router) showcasing skills, projects, and a contact form.

## Features

- **File-based routing** — `/`, `/about`, `/projects`, `/projects/[id]`, `/contact`
- **Server-side rendering** — `/projects` and `/projects/[id]` use `getServerSideProps` so they're rendered fresh on every request; the home page uses `getStaticProps`
- **API route** — `/api/contact` handles and validates contact form submissions
- **Images** — `next/image` used throughout for optimized, responsive images
- **Styling** — CSS Modules per component plus a small global stylesheet

## Project Structure

```
components/   Shared UI (Layout, Navbar, Footer, ProjectCard)
data/         Static data (projects, skills) simulating a CMS/database
pages/        Routes, including pages/api for the contact form endpoint
public/       Static assets (images, favicon)
styles/       Global CSS and per-component CSS Modules
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Deployment

The easiest way to deploy this app is [Vercel](https://vercel.com), the platform built by the creators of Next.js:

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js and deploys with zero configuration.

Alternatively, run `npm run build && npm start` on any Node.js host, or use platforms like Netlify or Render that support Next.js.
