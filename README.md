# BioGene Explorer

BioGene Explorer is an interactive bioinformatics research and educational web
application for exploring disease–gene associations and gene–gene interaction
networks.

It is a disease–gene network visualisation and computational graph analysis
platform powered by public NCBI, OMIM, and DisGeNET data.

## Tech stack

- React 19 and TypeScript, built with Vite
- Express server (`server.ts`)
- Tailwind CSS
- D3 Force for network graph layout
- Plotly for charts
- Google Gemini (`@google/genai`) for AI-assisted features

## Project structure

- `src/` — frontend application
- `api/`, `server/`, `backend/` — server-side code
- `data/` — data used by the application
- `public/` — static assets

## Getting started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in your own values:

- `GEMINI_API_KEY`
- `PYTHON_API_URL`
- `PORT`

## Scripts

- `npm run dev` — run the development server
- `npm run build` — build for production
- `npm run preview` — preview the production build
- `npm run lint` — type-check with TypeScript

## Author

Chandra Sai Siddartha Reddy — B.Tech CSE (AIML), Jain University, Bengaluru.
