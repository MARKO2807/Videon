# Videon

Web stranica za Videon videoprodukciju — [videon.hr](https://videon.hr).
React + Vite, hostano na Netlifyju (deploy automatski na svaki push na `main`).

## Pokretanje

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # produkcijski build u dist/
npm run lint
```

## Portfolio (Instagram feed)

Sekcija Portfolio prikazuje zadnje objave s Instagrama [@kiki.tke](https://www.instagram.com/kiki.tke/)
preko [Behold](https://app.behold.so) JSON feeda.

- ID feeda je u varijabli `VITE_BEHOLD_FEED_ID`:
  - lokalno u `.env.local` (predložak: `.env.example`)
  - na Netlifyju u *Project configuration → Environment variables*
- Bez ID-ja ili ako feed ne radi, prikazuju se placeholderi.
- Feed se u browseru pamti 10 minuta (`src/hooks/useInstagramFeed.js`).
- Opcije grida (broj objava, lajkovi, komentari) su na vrhu `src/components/Portfolio.jsx`.
- Ako Kiki promijeni lozinku na Instagramu, izvor u Beholdu treba ponovo autorizirati
  (Behold → Sources → isti auth link → Allow).

## O nama video

Kad bude video, staviti ga u `public/videos/` i upisati putanju u `ABOUT_VIDEO`
u `src/components/About.jsx`. Dok je `null`, tekst je centriran bez videa.

## SEO i AI crawleri

- `npm run build` nakon Vite builda **prerenderira** stranicu (`scripts/prerender.mjs`) u
  `dist/index.html` (HR) i `dist/en/index.html` (EN). Tako tražilice i AI crawleri koji ne
  izvršavaju JavaScript (GPTBot, ClaudeBot, PerplexityBot…) vide sav tekst. Ta je kopija
  skrivena, a React na njenom mjestu iscrta živu stranicu.
- Svaki jezik ima svoj URL: hrvatski je na `/`, engleski na `/en/`. Prebacivanje HR / EN
  mijenja i adresu. U `<head>` su hreflang i canonical.
- Meta podaci po jeziku (title, description) su u `translations.js` → `meta`. Strukturirani
  podaci (JSON-LD: tvrtka, usluge, Instagram) su u `index.html`.
- `public/robots.txt` (dopušteni su i AI crawleri), `public/sitemap.xml` (oba jezika) i
  `public/llms.txt` (sažetak za AI asistente). Kad se promijeni domena, sadržaj ili usluge,
  ažuriraj i njih, a u sitemapu `lastmod`.
- Fontovi su hostani lokalno (`src/fonts.js`, paketi `@fontsource`), bez Google Fontsa.
- `netlify.toml`: godišnje keširanje za `/assets/*` i sigurnosni headeri.

## Prijevodi

Svi tekstovi (HR / EN) su u `src/i18n/translations.js`.

## Snijeg i Djed Božićnjak

Od 1. prosinca do 6. siječnja po cijelom webu pada snijeg, a Djed Božićnjak sa sanjkama
preleti ekran odmah na otvaranju stranice, pa opet 5 s nakon svakog prelaska, naizmjence slijeva i zdesna
(`src/components/Winter.jsx`, crtež sanjki u `SantaSleigh.jsx`). Ako u bilo kojem trenutku
utipkaš `hohoho`, odmah ga pozoveš.

- Datumi su u `src/season.js`. Tamo `FORCE = true` / `false` uključuje ili isključuje sve to bez obzira na datum.
- Ako korisnik ima uključeno smanjeno kretanje (*reduce motion*), ništa se od toga ne prikazuje.
- Na slabijim uređajima pada manje pahulja. Ako stranica ne drži ~40 fps, snijeg se sam prorijedi.
