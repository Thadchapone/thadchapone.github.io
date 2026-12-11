# Thad_Oak Portfolio — Homepage Prototype v0.2

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript.
It is designed to publish directly on GitHub Pages without a build step.

## Files

- `index.html` — page structure and editable text
- `styles.css` — colors, typography, layout and responsive styling
- `script.js` — mobile navigation, current year and project loading
- `projects.json` — project cards (title, category, year, image and URL)
- `assets/` — image assets

## Homepage structure

1. Home — oversized PORT / FOLIO typography and links to the work and About sections
2. Selected Work — project cards loaded from `projects.json`
3. About — separate Thad_Oak introduction and existing portrait asset
4. Skills — editing and post-production skills
5. Contact — contact call to action

## Edit projects

Open `projects.json` and add or update entries. Example:

```json
{
  "title": "Project title",
  "category": "Short Film",
  "year": "2027",
  "image": "assets/project-thumbnail.webp",
  "url": "https://example.com"
}
```

Use an empty string for `image` if you want the built-in typographic placeholder card.

## Publish with GitHub Pages

1. Keep `index.html`, `styles.css`, `script.js`, `projects.json` and `assets/` in the repository root.
2. Open repository Settings → Pages.
3. Choose **Deploy from a branch**, branch **main**, folder **/(root)**.
4. Save and wait for the deployment to finish.

## Preview locally

Open `index.html` in a browser. For best results, use a local server (for example, VS Code with the Live Server extension), because the project list is loaded from `projects.json`.

## Before applying for jobs

Replace the placeholder email address in `index.html`, review the About text and skills, and replace sample project cards with approved work, thumbnails, links and credits.
