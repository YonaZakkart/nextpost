# Architecture

## Overview

NexPost is a client-side single-page application. React renders every view, React Router
owns navigation, and Axios talks to the public JSONPlaceholder API. There is no backend:
writes are acknowledged by the API but not persisted, so the app applies them to its local
state for the session.

## Stack and rationale

| Area | Choice | Why |
| --- | --- | --- |
| UI | React 19 | Component model, hooks and strict-mode-safe effects. |
| Build | Vite 8 | Fast dev server, native ESM and a small production bundle. |
| Routing | React Router 7 | Nested routes with a persistent layout and SPA navigation. |
| HTTP | Axios | Central instance, timeouts, cancellation signals and normalized errors. |
| i18n | i18next + react-i18next | Dictionary-based English/Spanish UI with plural support. |
| Styles | Tailwind CSS 4 | Design tokens in `@theme` and consistent utilities without scattered CSS. |
| Quality | ESLint 10 | Flat config with React Hooks and React Refresh rules. |

## Routes

| Path | View | Responsibility |
| --- | --- | --- |
| `/` | `HomePage` | Editorial hero and live community counters. |
| `/users` | `UsersPage` | Directory with local search over name, email and company. |
| `/users/:userId` | `UserDetailPage` | Profile header plus posts filtered by `userId`. |
| `/posts` | `PostsPage` | Full feed, create/edit form and deletion flow. |
| `*` | `NotFoundPage` | Friendly 404 with a way back home. |

## Folder structure

```text
src/
├── components/
│   ├── home/        # CommunityStats
│   ├── layout/      # AppLayout, Navbar, Footer, ScrollToTop
│   ├── posts/       # PostCard, PostForm, PostsSkeleton
│   ├── ui/          # PageHeader, LanguageSwitcher, EmptyState, ErrorState, Toast
│   └── users/       # UserCard
├── hooks/
│   ├── useRequest.js        # generic abortable request state machine
│   ├── useUsers.js          # GET /users
│   ├── useUser.js           # GET /users/:id
│   ├── usePosts.js          # GET /posts and GET /posts?userId=:id
│   └── useDocumentTitle.js  # per-route document title
├── i18n/
│   ├── index.js             # i18next setup and language persistence
│   └── locales/             # en.json and es.json
├── pages/                   # route-level views
├── services/
│   ├── api.js               # Axios instance, ApiError and error normalization
│   ├── users.js             # user endpoints
│   └── posts.js             # post endpoints
└── utils/                   # initials and local-post helpers
```

## Data flow

```text
JSONPlaceholder API
        ▲  axios (baseURL = VITE_API_URL)
        │
services/api.js  ──►  services/users.js · services/posts.js
        │
        ▼
hooks/useRequest.js  ──►  useUsers · useUser · usePosts · useUserPosts
        │
        ▼
pages/  ──►  components/
```

Pages never call Axios directly. They consume hooks, and hooks consume services. That keeps
HTTP details, state transitions and rendering separate.

## Request state model

`useRequest(fetcher, requestKey)` is the core of the data layer:

- **Status** is one of `loading`, `error` or `success`.
- **Derived loading** — the state stores the key of the request that produced it. If the
  current key (request key + attempt) does not match, the hook reports `loading` without
  calling `setState` during render or synchronously inside an effect.
- **Cancellation** — every request creates an `AbortController`; the cleanup aborts it and
  ignores late responses.
- **Retry** — increments an attempt counter, which changes the key and triggers a new request.
- **Mutate** — lets a page update the cached collection after a successful write without
  refetching all 100 posts.

## Mutations

| Action | Request | Local update |
| --- | --- | --- |
| Create | `POST /posts` | Prepend the returned post with a unique client id (`max id + 1`). |
| Edit | `PUT /posts/:id` | Replace title and body in the collection. |
| Delete | `DELETE /posts/:id` | Remove the post from the collection. |

Because JSONPlaceholder does not persist writes, posts created in the session receive ids
above 100. `utils/posts.js` treats those ids as local: editing or deleting them skips the API
call, while persisted posts (1–100) still use `PUT` and `DELETE`. A `404` on delete is treated
as "already gone" so the card can still be removed.

## Error handling

`toApiError` converts Axios failures into `ApiError` instances with an HTTP `status`:

- timeout (`ECONNABORTED`) → "The request timed out."
- no response → network error message.
- HTTP response → status-specific message.

Views render `ErrorState` with a retry action. A `404` on a user profile renders a dedicated
not-found state instead of an error.

## Internationalization

- Dictionaries live in `src/i18n/locales/en.json` and `es.json`; English is the default and
  fallback.
- The selected language is stored in `localStorage` under `nexpost.lang` and reflected in
  `<html lang>`.
- The navbar exposes an EN/ES switch. All visible copy, including validation messages and
  toasts, is translated.
- Counts use i18next plural keys (`count_one` / `count_other`).

## Styling

Tailwind CSS 4 defines the design system in `src/index.css`:

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0D0D0F` | Page background |
| `surface` | `#16161A` | Cards and toasts |
| `surface-2` | `#1D1D22` | Inputs and skeletons |
| `line` | `#2A2A31` | Subtle borders |
| `fg` | `#F4F4F5` | Primary text |
| `muted` | `#A1A1AA` | Secondary text |
| `accent` | `#E8B86D` | Actions and active states |
| `success` / `danger` | `#4ADE80` / `#F87171` | Feedback |

Typography pairs **Fraunces** for display headings with **Inter** for UI text, both
self-hosted through `@fontsource-variable`. Shared classes (`shell`, `card`, `btn`, `field`)
keep spacing, radii and focus states consistent.

## Quality

- `npm run lint` runs ESLint over all JS/JSX files.
- `npm run build` verifies the production bundle.
- GitHub Actions runs both on every push and pull request to `main`.
- Views were verified manually for loading, error, empty and success states at 320, 390 and
  1280 px, in both languages.

## Known limitations

- JSONPlaceholder does not persist writes; a reload restores the original data.
- All 100 posts render in a single grid; there is no pagination or virtualization.
- Local post ids are derived from the loaded collection, so they reset on reload.
- There is no automated component test suite; correctness is enforced by lint, build and the
  manual verification matrix above.

## Deployment

See [deployment.md](deployment.md) for Vercel configuration and post-deploy checks.
