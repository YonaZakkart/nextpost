# Deployment

NexPost is a static Vite build. Vercel is the recommended host because it detects the
framework, serves the `dist/` output and applies the SPA rewrite from `vercel.json`.

## Prerequisites

- The repository on GitHub.
- A Vercel account.
- Node `^20.19.0` or `>=22.12.0` for local builds.

## Deploy from the Vercel dashboard

1. Push the latest `main` branch.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected **Vite** preset. The build command is `npm run build` and the output
   directory is `dist` (also declared in `vercel.json`).
4. Add the environment variable for every environment:

   | Name | Value |
   | --- | --- |
   | `VITE_API_URL` | `https://jsonplaceholder.typicode.com` |

5. Deploy. Every later push to `main` produces a new production deployment, and pull
   requests get preview URLs.

## Deploy from the CLI

```bash
npx vercel login
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

The CLI reads `vercel.json`, so no extra flags are required.

## Why `vercel.json`

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

React Router handles `/users/1` in the browser. Without the rewrite, requesting that URL
directly would hit Vercel's filesystem, find no file and return 404. The rewrite serves
`index.html` for unknown paths while real files such as `/assets/*`, `/favicon.svg` and
`/robots.txt` keep being served normally.

## Environment variables

`VITE_API_URL` is embedded in the client bundle at build time. Vite exposes only variables
prefixed with `VITE_`, and their values are public; never put secrets in a `VITE_*` variable.
If the variable is missing, `src/services/api.js` falls back to the public JSONPlaceholder
URL, so preview builds work without configuration.

## Post-deploy checklist

- [ ] Home shows the live counters (10 members, 100 stories, 10 companies).
- [ ] `/users/1` loads when opened directly and survives a reload.
- [ ] The EN/ES switch changes the UI and survives a reload.
- [ ] Creating a post prepends it and shows the success toast.
- [ ] Editing and deleting update the card and show feedback.
- [ ] The browser console is free of errors.
- [ ] `robots.txt` and the social metadata are reachable.

## Continuous integration

`.github/workflows/ci.yml` runs `npm ci`, `npm run lint` and `npm run build` on every push
and pull request to `main`. A red check blocks the merge until the issue is fixed.
