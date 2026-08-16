// Next.js ships ambient declarations for CSS Modules ("*.module.css") but not
// for plain global stylesheets imported for their side effect only (e.g.
// `import "./globals.css"` in layout.tsx). Older TypeScript silently allows
// that; newer versions (TS2882) require an ambient module declaration for
// every side-effect import, so without this a correctly-compiling file can
// still show a false error depending on which TypeScript the editor uses.
declare module "*.css";
