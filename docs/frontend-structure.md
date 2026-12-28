# Frontend folder structure

The outer `app/` folder is the frontend npm workspace. Its inner `app/` folder contains Next.js routes. Each page owns its sections; the workspace-level `components/` folder holds reusable UI.

```text
app/                              Frontend workspace
  app/                            Next.js routes
    (home)/                       Homepage at /
      page.tsx                    Server data fetching and page composition
      _components/                Homepage navigation
      _lib/profile.ts             Homepage profile content and CMS links
      _sections/
        about/
        experience/
        education/
        certificates/
        testimonies/
        projects/
        posts/
        gallery/
    projects/
      page.tsx                    /projects
      _sections/                  ProjectsIntro and ProjectsShowcase
      [slug]/page.tsx              /projects/:slug
    posts/
      [slug]/page.tsx              /posts/:slug
      learning-neural-networks-from-scratch/
        page.tsx                  Dedicated learning journal
        _sections/NeuralNetworksArticle.tsx
    [slug]/
      page.tsx                    Sanity-managed pages at /:slug
      _sections/                  PageBuilder, BlockRenderer, Cta, InfoSection
    api/                          Chat and draft-mode route handlers
    layout.tsx                    Site-wide shell, fonts, live content
    globals.css
    site.css                      Shared résumé design system
    sitemap.ts
    favicon.ico
  components/                     Reusable components
    layout/                       Headers, footer, section headings, navigation
    content/                      Entry cards/details, images, dates, rich text
    ui/                           Shared arrow and social icons
    sanity/                       Draft-mode notifications
  lib/
    experience.ts                 Chronological ordering of experience dates
    site.ts                       Shared contact and social links
    posts.ts                      Local learning-post metadata and blog summaries
    technical-profile.ts          Project/role context and current learning focus
    chatbot/                      Server-side knowledge, resume, rate limiting
  sanity/
    lib/                          Clients, queries, draft actions, CMS utilities
  public/                         Static assets and the owner's HTML graph viewer
  sanity.types.ts                 Generated schema and query types
```

## Placement rules

1. Put a section used by one page in that page's `_sections/` folder. Its supporting view components stay beside it. For example, the homepage's project cards belong in `(home)/_sections/projects/`, while the full project showcase belongs in `projects/_sections/`.
2. Put a component reused across pages or sections in `components/`, grouped by its role. Blog and project detail routes both use `components/content/EntryDetailView.tsx`. It accepts Portable Text for CMS entries or a server-rendered article body for the local learning journal.
3. Keep `page.tsx` focused on route metadata, server data fetching, and composing sections. The résumé homepage is composed on the server; its navigation lives in `_components/` and uses the shared `SiteHeader`.
4. Keep page-specific data helpers in `_lib/`. Put cross-route server logic in `lib/`, and Sanity integration code in `sanity/lib/`.
5. Use relative imports within a page folder or between sibling components. Use aliases such as `@/components/content/EntryCard` for shared code. Avoid importing private sections from another page.
6. Add a global component only when there is a reusable role for it. A page using only a shared detail template does not need an extra wrapper section.

Next.js route groups such as `(home)` do not add a URL segment. Private folders beginning with `_` are excluded from routing, so page sections do not become public URLs. These are [Next.js folder conventions](https://nextjs.org/docs/app/getting-started/project-structure#route-groups-and-private-folders).

Tailwind scans both route sections and the shared `components/` folder. Sanity TypeGen scans the routes, shared components, libraries, and Sanity integration. Existing Nx commands still run schema extraction, type generation, and both applications.

The homepage's `projects/TechnicalSkills.tsx` owns the general skills list and current-learning note. Shared `components/content/TechnologyList.tsx` renders technology names for project cards, project detail pages, and experience highlights. `lib/technical-profile.ts` holds the owner's supplied project facts and learning copy, shared across routes. Sanity project fields `technicalSummary` and `technologies` override these project defaults when populated; an empty project technologies array intentionally clears the defaults. These additions do not modify published CMS documents.

`lib/experience-content.ts` prepares the typed experience entries from Sanity. The latest owner-supplied responsibilities and stacks are merged with existing CMS achievements and technologies, retaining document IDs, dates, links, and company artwork. Eastwest, Regal Rexnord, and UCC-INGO appear first under Professional experience. Client work follows with Steady Auto Growth, J5 Pharmacy, and Jimirene Maternity Clinic. A local SAG entry is added only when it is absent from the CMS and uses Present because no start date was supplied. It includes Steady Teams, the two supplied website links, and Sanity as a client-site tool. The profile's current employer is selected from professional roles, so Eastwest remains visible. The actual SAG favicon is stored in `public/images/companies/`, with its public source recorded beside it.

The homepage's `ProjectViewer` prioritizes the AI engine and RCV, then includes every remaining project in `components/content/HorizontalCarousel.tsx`. Cards remain server-rendered; the reusable client wrapper owns Previous/Next controls, keyboard navigation, and resize awareness. CSS provides native scroll snapping and equal-height cards, with project links aligned at the bottom. The track uses the tallest card's natural height rather than changing height during scrolling, so its native scrollbar and controls stay in place. Desktop/tablets show two cards and phones show one. Native horizontal scrolling remains available without JavaScript. The full `/projects` collection retains its grid. `TechnologyIcon.tsx` adds locally served technology logos or a category glyph alongside the visible label in the shared `TechnologyList`. Icon sources and licenses are recorded in `public/icons/technologies/icons-credits.json`; no icon CDN is used at runtime.

Technology badges, icon frames, and company-icon frames have transparent CSS backgrounds. The extra white icon tiles and company-frame borders are removed. Monochrome technology marks use a light treatment for visibility on the dark page, with that treatment reset for printing. Multicolor brand artwork keeps its source colors.

The learning journal at `/posts/learning-neural-networks-from-scratch` lives in the repository. `lib/posts.ts` supplies its title, date, summary, thumbnail, and shared URL, and merges that summary into the existing Sanity blog feed in date order. A matching slug is included only once. The journal owns its article section, uses the shared detail template, appears in the sitemap, and is linked from the highlighted Currently learning panel and profile. The article and blog thumbnail use the owner's unchanged two-input screenshot. The shared server component `components/content/ComputationGraph.tsx` embeds the owner's populated `public/learning/neural-networks/operations.html` in both Currently learning and the article. The lazy-loaded iframe allows scripts while keeping the embedded document isolated; its 2.2 MB graph is served as a separate static document rather than bundled into the homepage. The original SVG, JSON data, and JavaScript are preserved, with only narrow-screen toolbar CSS and focus styling added. It starts at input 783 and includes a link to open the complete viewer in a new tab. The supplied `graph_viewer.html` is an unpopulated template and is not served. Source details and the original file hash are recorded beside the HTML. Existing posts continue to use their Sanity content and generated types. Sample Work and all three demo routes, their page sections, and links have been removed.

## Verification

From the repository root:

```sh
npm run build
npm run typecheck
npm run lint
npm run serve
```

On Windows PowerShell, use `npm.cmd` when the npm PowerShell wrapper is restricted. Serving starts the frontend at `http://localhost:3000` and Studio at `http://localhost:3333`.

The frontend was verified with successful production builds, TypeScript checks, and lint checks for both workspaces. Lint still reports existing warnings. Schema extraction and TypeGen produce 38 schema types and 21 query types. The résumé redesign adds document IDs to experience, gallery, and certificate queries for stable React keys; the generated query types reflect those fields.

The homepage profile and right-hand experience column are composed in `(home)/page.tsx`. The profile contains no portrait. `ExperienceViewer` owns the role disclosures and a single active achievement preview across both groups. On wider screens, hover and keyboard focus open a scrollable text card using the prepared experience content, leaving the timeline compact. Screens at or below 760px use inline details so a floating preview cannot cover a role during a click or tap. `ExperienceHighlights` shares the exact content between the card and the inline details opened with tap/Enter. Small company icons remain visible beside each heading; there is no large hover image or plus icon. Native details/summary elements retain access without JavaScript, and Eastwest and SAG details start open. The optional Sanity `previewImage` remains in the schema/query types for retained content but is not rendered by this section.

`ExperienceViewer.tsx` opts into a development-only Fast Refresh reset. Experience components remount on source edits so an older mounted effect is not retained when its dependency list changes. Runtime effect dependencies remain complete and constant. Disclosure toggles use a functional state update. Hover, Escape/focus restoration, resize dismissal, and mobile inline details are verified after updates and on fresh loads.

Below the profile/experience columns, supporting sections return to the full-width page flow: education, visible certificate and supporting-document previews, projects with current learning and technical skills, gallery, and blog. `CertificateViewer` and `SupportingDocuments` render actual images in responsive grids and reuse `MediaLightbox` to open a full-size image. Supporting documents show every page with a short title and subtitle; the long descriptions remain in Sanity and are not rendered here. There are no supporting-section drawers. The page fetches all supporting Sanity data concurrently and passes generated query types to each section, keeping the content server-rendered and visible by default.

`education/Education.tsx` resolves the existing iTechtivity 2026 and GitGoing Sanity certificates into typed image data and passes it to the page-owned `EducationViewer.tsx`. The viewer renders the degree, ResCon/GitGoing teaching, Program Committee leadership, and internal-system work beside an image preview. ResCon shows the 3rd Place Best Presenter award (March 26–27, 2026), GitGoing shows its speaker certificate (September 25–26, 2024), and the degree/general school activities show the supplied graduation photograph. The low-opacity graduation background stays in place. Existing event links and the full nine-certificate collection remain available; no duplicate CMS asset or document was created.

Hover, keyboard focus, and tapping select the related preview. The last selection persists when moving to the image so it can open full-size through `MediaLightbox`. `EducationViewer` decodes the next optimized image before swapping, cancels outdated requests during rapid hovering, and uses a short Framer Motion crossfade with reduced-motion support. The frame and metadata reserve space to avoid movement as documents change. The default ResCon image and school copy remain server-rendered and visible without JavaScript.

Head of the Program Committee now selects the supplied committee-head graphic from `public/images/education/program-committee.png`, with its own title, caption, and alt text. The full square image is contained in the preview and opens full-size through the same lightbox. Source details are recorded in the education asset manifest. The degree and Internal systems continue to use the graduation photo.

The same section also includes the ResCon speaker role and a link to the existing ResCon 2026 post. The supplied graduation photograph is stored unchanged in `public/images/education/graduation.png` and imported statically for Next.js image optimization. It forms a decorative background with faded edges at 18% opacity on larger screens and 16% on phones. On larger screens, the image is focused within the left part of the section so the graduate's face appears beside the document preview. Phones use a separate crop centered on the graduate. Only the photograph is faded; text and the certificate retain full opacity. The background has no pointer interactions and is hidden from assistive technology. Its height on phones is limited so it fades before the certificate. Source details are recorded beside the asset.

The homepage gallery owns `GalleryViewer`, `GalleryLightbox`, `GalleryPhotoStage`, and its `GalleryPhoto` view type in `_sections/gallery/`. It shows three selected photographs and opens all photographs in a split image/thumbnail browser. The viewer handles selection, previous/next and keyboard navigation, focus management, and scroll restoration. `GalleryPhotoStage` decodes the requested Next.js image before a directional crossfade, retaining the current photo while loading and ignoring stale requests during rapid navigation. The existing Framer Motion dependency handles photo transitions and viewer entrance/exit, with reduced-motion support. Photos and thumbnails render fully opaque without color filters or a broad dark overlay; a compact title background provides contrast. Photos fill the image panel; there is no photo-fit control. Styles use `gallery-` classes and scoped panel/ink color variables. The reusable certificate/document `MediaLightbox` stays independent. The gallery consumes the existing generated `AllGalleryImagesQueryResult` without additional CMS queries or schema changes.

Microsoft Learn Student Ambassadors membership is highlighted as the first activity under the degree. Its blue title, border, and background follow the existing accent colors. Hover, keyboard focus, or tapping selects the existing MLSA certificate from the typed Sanity certificate data, and the preview opens full-size through the shared lightbox. Membership copy remains visible without JavaScript. No membership level or dates are assumed.

Browser checks cover the homepage, project list and detail, post detail, the learning journal, and sitemap. Sample Work and its three former demo URLs return 404. Private section folders remain excluded from routing. Production validation uses `.next-review` to preserve the active development preview.
