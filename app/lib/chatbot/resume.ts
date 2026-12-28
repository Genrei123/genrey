// Server-only: extracts plain text from public/resume.pdf for the chatbot's
// knowledge base. Only ever call this from server code (route handlers,
// server components) — it touches the filesystem and must never reach the
// client bundle.

import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

let cachedResumeText: string | null = null;
let workerConfigured = false;

/**
 * pdf-parse (v2) delegates to pdfjs-dist, which locates its worker script by
 * a path relative to its own module location. Once Next.js bundles this into
 * a single server chunk, that relative lookup breaks ("Setting up fake
 * worker failed"). Pointing it at the worker file's real on-disk location
 * (resolved the normal Node way, so it works however the package happens to
 * be hoisted) sidesteps that.
 */
function configureWorkerOnce(PDFParseCtor: typeof import("pdf-parse").PDFParse) {
  if (workerConfigured) return;
  workerConfigured = true;
  try {
    const require = createRequire(import.meta.url);
    // The raw worker file isn't a declared subpath in pdf-parse's package.json
    // "exports" map, so it can't be require.resolve()'d directly — resolve the
    // package's main entry instead and locate the worker as its sibling file.
    const indexPath = require.resolve("pdf-parse");
    const workerPath = path.join(path.dirname(indexPath), "pdf.worker.mjs");
    PDFParseCtor.setWorker(pathToFileURL(workerPath).href);
  } catch (err) {
    console.error("Chatbot: failed to configure pdf-parse worker path", err);
  }
}

/** Returns the resume's plain text, or an empty string if it can't be read/parsed. */
export async function getResumeText(): Promise<string> {
  if (cachedResumeText !== null) return cachedResumeText;

  try {
    const { PDFParse } = await import("pdf-parse");
    configureWorkerOnce(PDFParse);
    const buffer = await readFile(path.join(process.cwd(), "public", "resume.pdf"));
    const parser = new PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      cachedResumeText = result.text.trim();
    } finally {
      await parser.destroy();
    }
  } catch (err) {
    console.error("Chatbot: failed to parse public/resume.pdf", err);
    cachedResumeText = "";
  }

  return cachedResumeText;
}
