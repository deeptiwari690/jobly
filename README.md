# Jobly

A modern, Indeed-inspired job board — built to learn React Router from the ground up.

🔗 **[Live demo](https://deeptiwari690.github.io/jobly/)**

## What it does

- Same `/` route, two faces: a marketing landing page for guests, a real job feed for signed-in users
- Search + location filtering synced to the URL via search params
- Job detail pages with dynamic routes (`/jobs/:id`)
- Responsive nav with a mobile slide-in menu
- Mock auth flow (sign in / sign out)

## React Router concepts in here

- `createBrowserRouter` + `RouterProvider`
- Nested layouts with `<Outlet>`
- Route params (`useParams`) and search params (`useSearchParams`)
- `<Link>`, `<NavLink>`, `useNavigate`
- Auth-aware rendering on a shared route

## Stack

React 19 · TypeScript · React Router 7 · Vite · CSS Modules

## Status

Early-stage learning project running on local mock data. The UI is original — only the flow is Indeed-inspired, not the look.

## Run locally

```bash
npm install
npm run dev
```
