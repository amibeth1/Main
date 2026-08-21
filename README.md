# Momentum

A small marketing landing page for **Momentum**, a fictional campaign workspace.
It is a [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript app
used to bootstrap and demonstrate the development environment for this repository.

## Prerequisites

- Node.js 20+ (developed against Node 22)
- npm 10+

## Getting started

```bash
npm ci        # install pinned dependencies from package-lock.json
npm run dev   # start the dev server at http://localhost:5173
```

## Available scripts

| Command            | Description                                        |
| ------------------ | -------------------------------------------------- |
| `npm run dev`      | Start the Vite dev server on port 5173.            |
| `npm run build`    | Type-check and build the production bundle.         |
| `npm run preview`  | Preview the production build on port 4173.          |
| `npm run lint`     | Run ESLint over the project.                        |
| `npm run typecheck`| Type-check without emitting output.                 |

## Project structure

```
.
├── index.html          # App entry HTML
├── src/
│   ├── main.tsx        # React root
│   ├── App.tsx         # Landing page + interactive waitlist form
│   ├── App.css         # Component styles
│   └── index.css       # Global styles / theme
├── public/vite.svg     # Logo
└── vite.config.ts      # Vite configuration
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment:

- `install`: `npm ci` restores dependencies from the lockfile.
- `terminals`: a `dev` terminal runs `npm run dev`.
- `ports`: exposes the Vite dev server on port 5173.
