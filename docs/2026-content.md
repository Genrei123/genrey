# 2026 projects and achievements

The collection at `/2026` contains six technical entries and the personal story
of Bruno and Happy. It is reachable from the profile, the homepage's 2026 section,
and the main navigation. Its articles also appear in the date-sorted blog feed.

Six new articles are defined in `app/lib/year-2026.ts`. The existing neural-network
article keeps its URL and interactive graph. `app/lib/posts.ts` merges all local
posts with Sanity summaries, with one entry per slug. The dynamic post route serves
the local articles before falling back to Sanity. No CMS document, schema, or query
was changed. All articles and the collection are included in the sitemap.

The seven collages in `app/public/images/2026/` were copied from the owner's
`C:/Projects/2026/Facebook` folder without changing their pixels. They have no added
caption overlays. A reader can open a full-size original from each new article.
`sources.json` records SHA-256 hashes. The collection uses the owner's real photos,
screenshots, and existing design system; no stock or generated images are used.

The new post date, 29 December 2026, is the publication date of these retrospective
notes, not an invented date of completion for each project. The neural-network
post retains its existing publication date.

The copy preserves the evidence boundaries:

- RCV credits Team RCV and uses the owner's Ethereum, Raspberry Pi 4, and Firebase
  context. The authentication screenshot is a saved 19-test result.
- Docker describes the measured local timings, cached-image startup, health checks,
  named volume, and the static page's lack of a Redis integration. Its downloadable
  Compose example uses the same configuration and a public nginx base image in
  place of the local k3s-derived base used by the recording.
- HPA documents the verified local k3d/k3s run from one replica to four and back to
  one, rather than claiming a production or physical Raspberry Pi cluster.
- Multisite describes actual GROQ queries against local sample documents and
  explicitly distinguishes that preview from a configured Sanity cloud workflow.
- Spring AI describes the scripted model, real local tools, MongoDB and CSV,
  21 passing backend tests and six skipped live-model tests.
- Neural networks remains an ongoing forward/backpropagation learning project.
- Bruno and Happy uses the owner's rescue story, without invented treatment,
  medical details, dates, or photo-to-name assignments.

The earlier demonstration servers and containers were stopped before work on the
portfolio. Only the portfolio preview needs to run for this update.

## Validation

Frontend TypeScript, lint, and the production build pass. The production build
generates 29 pages. The existing `PortableText.tsx` image optimization warning
remains; there are no new lint warnings. Generated Sanity types are unchanged.

The production browser review verifies all seven collection entries, articles,
original full-size images, unique homepage blog links, share metadata, sitemap,
Docker downloads, an existing Sanity article, unknown-post 404 behavior, and
server-rendered content without JavaScript. Layout checks cover 1440, 1024, 900,
768, 390, and 320 pixels, including header spacing and mobile navigation. No page
errors or hydration/key warnings were observed. The review report and screenshots
are kept in ignored `artifacts/2026/`.

The design skill reports `GATE: OFF (no build active)` for this incremental
content update. The existing charcoal, blue, typography, entry-card system, and
reading layout are retained. No new design waivers or stand-in photographs were
introduced.
