# Project investigation

## Structure

- The root is a private npm workspace with one package lock. Shared styling and animation dependencies live here.
- `app/` (`nextjs-app`, Nx project `frontend`) is a Next.js 15 App Router application with React 19. It renders a portfolio, projects, blog posts, sample work, and a Sanity-backed chatbot using Gemini and a local resume PDF.
- `studio/` (`starter-template`, Nx project `studio`) is a standalone Sanity 4 Studio using Structure, Presentation, Vision, Assist, and Unsplash plugins. Content types include settings, posts, projects, experience, certificates, galleries, tech stack, and testimonies.
- Sanity project `1fqlmhsf` belongs to organization `ovRvlBZEN`. Both applications use its `production` dataset. The frontend is hosted at `www.genrey.tech` on Vercel.

## Findings addressed

1. The original parallel npm runner started both apps but had no task dependency graph. Nx now coordinates serving, type generation, checks, and builds without moving application source files.
2. Frontend type generation could read an old committed Studio schema. Both workspaces now depend on schema extraction before generating types, and all serve/build/typecheck targets depend on generated types.
3. Frontend Sanity 3 and Studio Sanity 4 caused plugin types and module augmentations to resolve against different Sanity versions. Both use Sanity 4; the frontend uses the compatible next-sanity 10 integration and client 7.
4. React 18 declarations were mixed with React 19 runtime packages. Shared React 19 type overrides align transitive declarations; the frontend's hard-coded React path was removed.
5. The read token variable existed in an example file but was not used by the live-query or draft-mode clients. Both now consume it on the server. Public content still works without a token.
6. Studio project previews used a route that differed from `/projects/[slug]`. The resolver and main-document route now match the frontend.
7. Placeholder Sanity project IDs and placeholder optional credentials made fresh setup unreliable. Public project IDs are set, optional secrets are blank, and setup preserves existing environment files.
8. The published post `7aaf9dda-8968-4596-8134-cd663da078d1` was titled `ResCon 2027`; its slug and body already used 2026. A revision-guarded title correction publishes `ResCon 2026` with a local backup. The local About fallback already used 2026.
9. The install audit reported critical advisories against Next.js 15.1.11. Next.js and its ESLint configuration were updated to 15.5.31, within the existing major version. See the [upstream image optimization advisory](https://github.com/advisories/GHSA-2464-fhr4-w9xw). The unused React Router dependency was removed.

## Operational details

- Local setup copies example environment files but does not overwrite local credentials. Sanity Studio authentication remains the user's own login.
- Schema extraction, Studio type generation, and frontend type generation run sequentially before either server or build starts. This prevents concurrent Sanity CLI processes from competing for its user config file on Windows. During an active dev session, rerun type generation after changing schemas or queries.
- Studio auto-updates are disabled so the deployed runtime uses the same installed versions as schema extraction and type checking.
- Nx caches generated files and checks; CMS-dependent production builds are uncached. Frontend generated-type and typecheck inputs include Studio sources, so schema edits invalidate those tasks.
- The frontend and Studio retain separate deployment commands. Publishing content is a Sanity operation; Vercel rendering and cache revalidation determine when an existing generated page displays the update.
- Some display components and chatbot formatters still accept `any`. Generated query types are available and compilation verifies their current consumers; a full removal of existing `any` annotations is a separate refactor.
- The dependency audit also reports inherited Sanity and other transitive dependency advisories. Resolving all of them requires additional major upgrades; this integration does not claim a clean security audit.

## Validation

- A clean `npm run bootstrap` installed the lockfile, preserved existing local environment files, and started both applications. Analytics consent is explicitly disabled in Nx configuration, avoiding its first-run prompt.
- `npm run typecheck` passed for both projects, generating 38 schema types and 21 frontend GROQ query result types.
- `npm run lint` passed with existing image, hook-dependency, and unused-import warnings.
- `npm run build` passed for both applications; the frontend generated all 25 pages. Its generated ResCon article HTML contains 2026 and no old title.
- Browser smoke tests returned HTTP 200 for `/`, `/projects`, `/posts/rescon-2026`, and `/sample-work`; Studio displayed its login screen at port 3333. No browser errors were observed.
- The targeted content correction was published and verified; rerunning the correction reports no changes needed.
- The follow-up production dependency audit reported zero critical advisories, with 52 lower-severity findings remaining in the inherited dependency tree.
