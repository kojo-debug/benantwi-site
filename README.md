# benantwi.com

The personal website of Benjamin Antwi: IT operations leader, incident commander and AI builder.

It's a fast static site built with React, Vite and Framer Motion. There are seven pages (Home, About, Expertise, AI Lab, Impact, Experience and Ventures) plus a 404 page.

## Hosting (free) on Cloudflare Pages

1. Sign in at https://dash.cloudflare.com (a free account is fine) and open **Workers & Pages → Create → Pages → Connect to Git**.
2. Choose this repository (`kojo-debug/benantwi-site`) and enter these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Click **Save and Deploy**. Every push to `main` then republishes the site automatically.
4. Add your domain under **Custom domains**, for example `benantwi.com`.

Netlify works the same way, using the same build command and output folder.

## Editing

| What | Where |
|---|---|
| Email, LinkedIn and Ramah links | `src/site.ts` |
| Page text | `src/pages.tsx` |
| Career ring roles | `src/components/CareerRing.tsx` |
| Impact case files | `src/components/Casebook.tsx` |
| Ventures map | `src/components/VentureBridge.tsx` |
| Skills and credentials | `src/components/SkillsMatrix.tsx` |
| Page titles and Google descriptions | the `index.html` file in each page folder |
| Colors and fonts | `src/styles.css` |

If the domain is not `benantwi.com`, also update it in each `index.html` file, `public/robots.txt` and `public/sitemap.xml`.

## Run it locally

```bash
npm install
npm run dev      # preview at http://localhost:5173
npm run build    # production build in dist/
```

## Live site since 23 December 2026

The live site (branch `gh-pages`) is built from `redesign/preview.html`, not from `src/`, which holds the older design.
To publish a change, update `redesign/preview.html`, run `python3 redesign/build.py redesign/preview.html <copy of gh-pages> out`, and copy `out` to `gh-pages`.
The previous live site is kept in the branch `backup-live-2026-12-17`.
