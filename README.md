# Genrey O. Cristobal

Fullstack Engineer · Caloocan City, Philippines

📧 [genreycristobal03@gmail.com](mailto:genreycristobal03@gmail.com) · 📱 (+63) 949 770 8503 · 🌐 [genrey.tech](https://genrey.tech/)

I'm a fullstack engineer who enjoys turning complex requirements into clean, maintainable software — from regulatory compliance platforms and clinic management systems to internal developer tooling.

## Work Experience

**Fullstack Engineer — Eastwest Banking Corporation**
*June 2026 – Present*
- Built the AFASA Engine API and companion WebTool from idea to production — a backend service serving compliance procedure reports and a frontend for viewing and navigating AFASA procedures, integrated end-to-end
- Standardized project scaffolding across 4+ team repositories, templating the full Azure + AKS stack so new services start production-ready instead of from scratch
- Containerized services with Docker and deployed to Azure Kubernetes Service (AKS) via Helm, owning the full path from local development to production

**Software Developer (Contract) — [Regal Rexnord](https://regalrexnord.com)**
*May 2025 – April 2026 · Pasig, Metro Manila*
- Promoted from intern to project-based Software Developer, contributing to enterprise-scale applications supporting multiple Regal Rexnord business segments
- Built 12+ reusable Sitecore XM Cloud components using Next.js and GraphQL across ~5+ sites
- Collaborated within a ~20-member global SCRUM team (US & India) to deliver iterative frontend releases
- Served as a technical resource for ~50% of offshore developers, accelerating component delivery timelines
- Mentored and trained 2 international interns, enabling independent contribution

**Software Developer (Contract) — J'5 Pharmacy**
*June 2025 – December 2025*
- Engineered a real-time price monitoring tool using Puppeteer and Express.js, eliminating the need for manual data scraping and reducing operational costs related to external market research by ~90%, deployed on Railway

**Fullstack Developer (Contract) — Jimirene Maternity Clinic**
*August 2024 – July 2025*
- Spearheaded a team of 5 to architect a Clinic Management System using Spring Boot and Electron, reducing PhilHealth claim processing time by an estimated ~80% via intelligent form auto-population, deployed on Azure

## Projects

**[Regulatory Compliance Verification](https://rcv-steel.vercel.app) — Thesis Project Manager**
- Led development of a full-stack Web3 RegTech platform using React, Flutter, Node.js, TypeScript, PostgreSQL, and Redis to automate Philippine animal feed compliance verification
- Designed and implemented a CI/CD pipeline using GitHub Actions with automatic production builds and deployments on push to main (Vercel, Railway, Heroku, Firebase)

## Education, Leadership & Affiliations

**University of Caloocan City** — BS, Computer Science *(April 2026)*
- Graduated with Latin Honors as Cum Laude, Batch 2026
- Head of Program Committee, BS Computer Science Council — organized technical events exploring GitHub and Visual Studio Code, impacting over 1,000+ students

## Certifications

Certified Java NC3 Passer · BPI Data Analytics · CS50 · Former Microsoft Learn Student Ambassador

## Skills

**Languages & Frameworks:** JavaScript, TypeScript, React, Next.js, Node.js, Flutter, ASP.NET Core, Spring Boot, Java, C#, .NET Framework, Python

**Tools & Platforms:** GraphQL, PostgreSQL, MySQL, Redis, Sitecore XM Cloud, Tailwind CSS, Git, GitHub, UiPath, Bash, Microsoft Azure, Linux/Unix, Firebase

---

## About This Repository

This is the source code for my personal portfolio site, [genrey.tech](https://genrey.tech/):

- **[Next.js](https://nextjs.org/)** — frontend framework
- **[Sanity](https://www.sanity.io/)** — headless CMS, so content stays editable without touching code
- **[Tailwind CSS](https://tailwindcss.com/)** — styling

Content (posts, projects, certificates, testimonies) is managed in Sanity Studio; the UI and design system live in the Next.js app. [Nx](https://nx.dev) coordinates both npm workspaces and their shared Sanity schema.

## Local development

Use Node.js 22.12+ (Node 24 LTS recommended) and npm 10+. From the repository root, one command installs the locked dependencies, creates missing local environment files, generates Sanity types, and serves both applications:

```sh
npm run bootstrap
```

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if the execution policy blocks npm's PowerShell wrapper. Stop both development servers with Ctrl+C.

After the initial setup:

```sh
npm run serve
```

- Frontend: http://localhost:3000
- Sanity Studio: http://localhost:3333

Both connect to Sanity project `1fqlmhsf`, dataset `production`. `npm run setup` copies the example files to `app/.env.local` and `studio/.env.local` only when those files do not exist. Existing environment files are preserved. Published content is public; sign in to Studio to edit it.

Set `SANITY_API_READ_TOKEN` in `app/.env.local` to a valid Sanity viewer token for draft preview. It is used only on the server by live queries and the draft-mode endpoint. The chat interface is removed; `GEMINI_API_KEY` is only used by the retained chat API and is optional for local startup. Keep credentials in ignored environment files.

## Workspace commands

| Command | Result |
| --- | --- |
| `npm run bootstrap` | Install with `npm ci`, set up local env files, serve both apps |
| `npm run serve` / `npm run dev` | Serve frontend and Studio together through Nx |
| `npx nx serve frontend` | Serve only the Next.js frontend |
| `npx nx serve studio` | Serve only Sanity Studio |
| `npm run typegen` | Extract the schema and generate both sets of Sanity types |
| `npm run typecheck` | Regenerate types as needed and check both TypeScript projects |
| `npm run lint` | Lint both workspaces |
| `npm run build` | Build both applications for production |
| `npx nx build frontend` | Build the frontend and its generated type dependencies |
| `npx nx build studio` | Build Studio and its generated type dependencies |
| `npx nx graph` | Inspect project and task dependencies |

The existing workspace commands such as `npm run build --workspace=app` also use Nx. Runtime tools stay in their original workspaces; no framework generator or Nx Cloud account is required.

Frontend type checking also runs `next typegen` through Nx before TypeScript. This generates the route and image declarations needed on a clean checkout without starting the development server or running a production build.

## Sanity types

Studio's schema in `studio/src/schemaTypes/` is the source of truth. Nx runs schema extraction, Studio type generation, and frontend type generation in sequence before either application serves or builds. This also avoids competing writes to Sanity's shared CLI config on Windows. Required field validation is reflected in generated types. Query scanning covers `app/sanity/`, `app/app/`, `app/components/`, and `app/lib/`.

Type generation is configured in each workspace's `sanity.cli.ts`. Commit `studio/schema.json`, `studio/sanity.types.ts`, and `app/sanity.types.ts` when schemas or queries change. Regenerate with `npm run typegen`; never edit generated types manually. Nx caches schema extraction, type generation, linting, and type checks. Production builds always run so current CMS content is included. After changing a schema or query during a running dev session, rerun `npm run typegen` (or restart `npm run serve`).

## Publishing

The frontend is hosted on Vercel with `app` as its root directory. Run installs from the repository root and use the workspace build command so Nx can access Studio's schema. Ensure Vercel includes files outside the root directory and installs development dependencies (Nx is a development dependency). Configure the same Sanity environment values in Vercel. Studio can be deployed separately with `npm run deploy --workspace=studio` after setting `SANITY_STUDIO_STUDIO_HOST` and signing in with `npx sanity login` from `studio`.

Content is published directly to Sanity. The targeted ResCon title correction has a reproducible dry run:

```sh
npm run content:fix-rescon
```

To apply it, set `SANITY_AUTH_TOKEN` in a root `.env.local` to a valid editor credential, then run `npm run content:fix-rescon -- --apply`. The script saves a local backup under ignored `artifacts/`, patches only matching post titles using revision checks, and verifies the result. It does not publish unrelated draft changes. Vercel's existing rendered pages can need live revalidation or a new deployment after CMS content changes.

See [project investigation notes](docs/project-investigation.md) for the architecture and the issues addressed by this integration.

See [frontend folder structure](docs/frontend-structure.md) for page folders, their sections, and reusable components.

The homepage now follows a résumé, work, gallery, and writing sequence. See the [redesign plan](docs/redesign-plan.md) and [design review](docs/redesign-review.md) for the layout decisions and verification results.
