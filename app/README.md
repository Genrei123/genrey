# Portfolio frontend

This is the Next.js frontend workspace, named `frontend` in Nx. Run these commands from the repository root:

```sh
npm run bootstrap           # First setup: install dependencies and serve both apps
npm run serve               # Serve the frontend and Sanity Studio
npx nx serve frontend       # Serve only the frontend
npx nx build frontend       # Production build with generated Sanity types
npx nx typecheck frontend
```

The frontend runs at `http://localhost:3000`. On Windows PowerShell, use `npm.cmd` and `npx.cmd` if the PowerShell wrappers are restricted.

- `app/` contains routes, with page-specific sections in each page's `_sections/` folder. Start with `app/(home)/page.tsx` for the homepage.
- `components/` contains reusable layout, content, UI, and Sanity components.
- `lib/` contains shared helpers and server logic; page-specific helpers stay with their page.
- `sanity/` contains the CMS clients, GROQ queries, and integration utilities.
- `public/` contains static assets.

See the [full folder map and placement rules](../docs/frontend-structure.md) and [repository setup](../README.md#local-development).
