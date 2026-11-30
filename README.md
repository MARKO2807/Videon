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

## Prijevodi

Svi tekstovi (HR / EN) su u `src/i18n/translations.js`.
