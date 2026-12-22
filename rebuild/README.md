# Maison de Muse, rebuilt (review version)

A ground-up rebuild that sits beside the existing game. Nothing outside this folder changed, and it keeps its own save, so games in progress are not affected.

**To play:** open `index.html`. Everything (3D, fonts, photos) is inside that one file, so it also works offline.

**To change it:** edit the files in `src`, then run `npm install` once and `npm run build`.

| File | What it holds |
|---|---|
| `src/engine.js` | Rules: scent chemistry, client briefs, accords, sales. No screens, so it can be tested alone |
| `src/studio3d.js` | The 3D bottle and box studio |
| `src/ui.js`, `src/style.css` | Screens |
| `src/materials.json`, `src/photos.json` | The 64 ingredients and photos from the original game |
