# GoWhy Website

Static catalog site for the GoWhy YouTube channel
(https://www.youtube.com/@gowhyworks) — "How machines work, cut open in 3D."
Plain HTML/CSS/JS, no build step. Ready for GitHub Pages.

## Files

- `index.html` — page structure (hero, video catalog, coming soon, about)
- `styles.css` — retro black-and-white styling, mobile-first
- `script.js` — video catalog data + search/filter logic
- `assets/` — logo, banner, and optimized thumbnails (800px wide)

## Preview locally

Open `index.html` in any browser, or run a tiny server:

```bash
cd gowhy-website
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

1. Create a GitHub account at https://github.com if you don't have one.
2. Create a new **public** repository, e.g. `gowhy-website`
   (or name it `<username>.github.io` for the root address).
3. Upload everything in this folder to the repository root
   (web UI: "uploading an existing file", drag all files and the
   `assets` folder in, then commit).
4. In the repo: **Settings → Pages → Build and deployment →
   Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.**
5. After a minute the site is live at
   `https://<username>.github.io/gowhy-website/`
   (or `https://<username>.github.io/` for the special repo name).

Optional: add a custom domain later under Settings → Pages → Custom domain.

## Adding a new video

1. Save its thumbnail into `assets/` (about 800×450 JPG).
2. In `script.js`, copy a video object to the **top** of the `VIDEOS`
   list and change the fields (episode number, category, title, blurb,
   thumbnail path, YouTube URL, Shorts URL or `null`).
3. Remove its topic from the "Coming soon" list in `index.html`.
4. Commit/push (or re-upload the changed files in the GitHub web UI).
   GitHub Pages redeploys automatically.
