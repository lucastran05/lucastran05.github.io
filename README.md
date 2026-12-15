# Personal Academic Portfolio

English and Vietnamese portfolio built with Vite and React.

## HTML CV

The View CV link opens `public/CV-DevOps-Intern.html`. Vite copies the original
from `../CV-DevOps-Intern.html` at startup and build time, and watches it during
development. When the original HTML changes, Vite runs `export_cv.py` with
Python, Playwright and Chrome to refresh the PDF and the local offline download
helper. Keep the generated helper beside the original HTML for file URLs.
Commit both the public HTML and PDF for standalone checkouts.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages (user site)

This project is configured for the user page URL:

- https://lucastran05.github.io

Deployment command:

```bash
npm run deploy
```

What this does:

1. Runs `predeploy` to build the app into `dist/`.
2. Publishes `dist/` to the `gh-pages` branch.

Required repository setup:

1. Use a repository named `lucastran05.github.io`.
2. Push your source code to the default branch (`main`).
3. In GitHub repository settings, under **Pages**, set source to:
	- Branch: `gh-pages`
	- Folder: `/ (root)`
