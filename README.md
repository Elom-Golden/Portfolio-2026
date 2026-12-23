# Portfolio 2026, Elom Joël Attisso

Site bilingue (français, anglais) en React et Vite, sans framework CSS.

```bash
npm install
npm run dev      # développement
npm run build    # version de production, dans dist/
npm run lint
```

## Modifier le contenu

- Textes : `src/i18n/fr.json` et `src/i18n/en.json`
- Projets : `src/data/projects.js`, images dans `public/projects/`
- Affiches : `src/data/images.js`, images dans `public/posters/` (grande version et vignette `-s`)
- Coordonnées : `src/data/links.js`
- CV : modifier `cv/cv.html`, puis l’imprimer en PDF vers `public/cv.pdf`
- Photo : remplacer `public/portrait.webp` (format 4:5)
- Couleurs : variables en haut de `src/index.css`
- Animations : section « Apparitions » de `src/index.css` ; fond animé : `src/components/Backdrop.jsx`

`npm run build:preview` produit un aperçu autonome, sans réécriture d'adresses.
`vercel.json` renvoie toutes les adresses vers `index.html`. Sur un autre hébergeur, prévoir la même règle.
