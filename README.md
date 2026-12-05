# NexPost

[![CI](https://github.com/YonaZakkart/nextpost/actions/workflows/ci.yml/badge.svg)](https://github.com/YonaZakkart/nextpost/actions/workflows/ci.yml)

A minimalist editorial panel for a community of writers, built with React and the public
[JSONPlaceholder](https://jsonplaceholder.typicode.com) API.

**[Spanish ver →](docs/README_ES.md)**

![NexPost home page](docs/screenshots/home.webp)

> Project for the **Desarrollador Web Front-End 1** bootcamp.

## What it does

- **Home** — editorial landing with live counts of members, stories and companies.
- **Users** — searchable directory with name, email and company.
- **User detail** — profile card and every post published by that member.
- **Posts** — board with create, edit and delete flows, required-field validation and toasts.
- **Bilingual UI** — English by default, Spanish through i18next, persisted per browser.
- **Responsive dark theme** — Tailwind CSS 4 with custom design tokens.

| Users directory | User detail | Post editor |
| --- | --- | --- |
| ![Users page](docs/screenshots/users.webp) | ![User detail](docs/screenshots/detail.webp) | ![Post editor](docs/screenshots/posts.webp) |

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19 |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| HTTP client | Axios |
| Internationalization | i18next + react-i18next |
| Styles | Tailwind CSS 4 |
| Quality | ESLint 10 + GitHub Actions |

## Getting started

Requirements: Node `^20.19.0` or `>=22.12.0`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`VITE_API_URL` is optional; without it the app falls back to
`https://jsonplaceholder.typicode.com`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Serve the production bundle locally |
| `npm run lint` | Run ESLint over the project |

## Project structure

```text
src/
├── components/   # layout, shared UI and feature components
├── hooks/        # data fetching, request state and document title
├── i18n/         # i18next setup and EN/ES dictionaries
├── pages/        # route-level views
├── services/     # Axios client and JSONPlaceholder endpoints
└── utils/        # small shared helpers
```

## Deployment

The project is ready for Vercel. `vercel.json` rewrites every route to `index.html` so
client-side routes keep working on reload.

See [docs/deployment.md](docs/deployment.md) for the step-by-step guide.

## Documentation

- [Architecture](docs/architecture.md) — stack, data flow, state model and conventions.
- [Deployment](docs/deployment.md) — Vercel configuration and post-deploy checks.
- [Documentación en español](docs/README_ES.md).

## Notes

JSONPlaceholder is a mock API: `POST`, `PUT` and `DELETE` answer successfully but nothing is
persisted. NexPost applies each change to the client state for the current session, so a full
page reload restores the original 100 posts.
