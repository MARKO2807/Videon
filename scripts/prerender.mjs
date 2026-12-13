// Runs after `vite build` and the SSR build of src/entry-server.jsx (see
// package.json). Writes the rendered page into dist/index.html (Croatian) and
// dist/en/index.html (English), so search engines and AI crawlers that don't
// run JavaScript still get the full text, and each language has its own URL.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist/`;
const ssr = `${root}dist-ssr/`;
const SITE = "https://videon.hr";

const { render, translations } = await import(pathToFileURL(`${ssr}entry-server.js`).href);
const template = await readFile(`${dist}index.html`, "utf8");

const OG = {
  hr: {
    description:
      "Reelsi, eventi, produkcija i montaža, snimanje dronom i postprodukcija. Pričamo vaše priče kroz sliku.",
    imageAlt: "Videon — videoprodukcija iz Zagreba, neonski logo u okviru",
  },
  en: {
    description:
      "Reels, events, production and editing, drone filming and post-production. We tell your stories through pictures.",
    imageAlt: "Videon — video production in Zagreb, neon logo in a camera frame",
  },
};

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: no <meta ${attr}="${key}"> in index.html`);
  return html.replace(re, `$1${escape(value)}$2`);
}

function page(lang) {
  const meta = translations[lang].meta;
  const other = lang === "hr" ? "en" : "hr";
  const url = lang === "hr" ? `${SITE}/` : `${SITE}/en/`;
  let html = template;

  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = setMeta(html, "name", "description", meta.description);
  html = setMeta(html, "property", "og:locale", meta.ogLocale);
  html = setMeta(html, "property", "og:locale:alternate", translations[other].meta.ogLocale);
  html = setMeta(html, "property", "og:title", meta.title);
  html = setMeta(html, "property", "og:description", OG[lang].description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image:alt", OG[lang].imageAlt);

  // The static twin form at the end of index.html is what registers the
  // Netlify form; strip the attributes here so the copy can't register a
  // second "contact" form.
  const body = render(lang).replace(/\s(?:data-netlify|data-netlify-honeypot)="[^"]*"/g, "");
  if (body.includes("data-netlify")) throw new Error("prerender: data-netlify left in the page copy");
  if (!html.includes('<div id="root"></div>')) throw new Error("prerender: no empty #root in index.html");
  return html.replace('<div id="root"></div>', `<div id="root"><div id="prerendered">${body}</div></div>`);
}

await writeFile(`${dist}index.html`, page("hr"));
await mkdir(`${dist}en`, { recursive: true });
await writeFile(`${dist}en/index.html`, page("en"));
await rm(ssr, { recursive: true, force: true });

console.log("prerendered dist/index.html (hr) and dist/en/index.html (en)");
