// Copy the Monodot docs site (design-studio, checked out next to this repo: npm run build && npm run artifact && DOCS_PUBLIC=1 npm run docs) into dist/monodot/.
// Set REQUIRE_DOCS=1 (the deploy does) to fail when it is missing; otherwise it only warns.
import { cpSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const src = fileURLToPath(new URL('../../design-studio/docs-site/', import.meta.url));
const out = fileURLToPath(new URL('../dist/monodot/', import.meta.url));
if (!existsSync(src + 'index.html')) {
  const msg = 'docs-site/ not built: /monodot/ link will 404. Build it in ../design-studio with DOCS_PUBLIC=1 npm run docs.';
  if (process.env.REQUIRE_DOCS === '1') { console.error(msg); process.exit(1); }
  console.warn('add-docs: ' + msg);
} else {
  // The public site must get the public docs build: no maintainer guides, no private wording.
  const internal = ['g-first-release.html', 'g-hosting.html', 'g-releasing.html', 'g-figma-library.html'].filter((f) => existsSync(src + f));
  const sharedTheme = readFileSync(src + 'assets/site.js', 'utf8').includes("'monodot-theme'");
  if (internal.length || !sharedTheme) {
    console.error(`add-docs: docs-site/ is not the public build (${internal.join(', ') || 'theme key'}). Rebuild with DOCS_PUBLIC=1 npm run docs.`);
    process.exit(1);
  }
  cpSync(src, out, { recursive: true });
  console.log('add-docs: Monodot docs copied to dist/monodot/');
}
