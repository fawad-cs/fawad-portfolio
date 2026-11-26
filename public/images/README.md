# Images

Put every image the site uses in this folder. Paths in the data files start with `/images/...`.

| Folder | What goes here | Referenced from |
|---|---|---|
| `profile/` | Your photo, e.g. `profile/fawad.webp` (portrait, about 1200×1500) | `src/data/profile.js` → `photo.src` |
| `projects/<slug>/` | `cover.webp` (1600×1000) and `shot-1.webp`, `shot-2.webp`… | `src/data/projects.js` → `cover`, `screenshots` |
| `achievements/` | Certificate images | `src/data/achievements.js` |
| `journal/` | Article cover images | `src/data/journal.js` |

Tips:
- Use **.webp** at quality 80. A free converter is squoosh.app.
- Keep each file under about 300 KB.
- Use lowercase file names with hyphens, no spaces.
- If an image path is empty or the file is missing, the site shows a designed placeholder instead of a broken image.
