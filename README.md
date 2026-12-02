# Sabarna Karmakar — Personal Link Hub

Official static personal hub and identity website for **Sabarna Karmakar** (Graphic Designer, Writer, and Independent Creator), hosted on GitHub Pages at [https://sabarna05.github.io/](https://sabarna05.github.io/).

## Project Structure

```text
sabarna05.github.io/
├── index.html          # Semantic HTML5 structure, SEO metadata, Schema.org JSON-LD, About dialog
├── style.css           # Pure CSS3 monochrome styling & responsive mobile/tablet/desktop layout
├── script.js           # Vanilla JavaScript content hydration, JSON-LD sync & About modal behavior
├── assets/
│   ├── sabarna-karmakar.jpeg
│   └── favicon.svg
├── data/
│   └── content.json    # Editable profile details, social links, publications & biography
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Canonical URL sitemap
└── .nojekyll           # Direct static serving on GitHub Pages
```

## Editing Content

Update links, profile copy, publications, or the About biography in `data/content.json` without modifying the layout or styling. If updating the homepage biography or Search Console verification meta tag (`<meta name="google-site-verification" ... />`), update `index.html` as well so static HTML crawlers see the latest content immediately.

## Deployment (GitHub Pages)

1. Push changes to the `main` branch of `sabarna05/sabarna05.github.io`.
2. In repository **Settings → Pages**, set **Source** to **Deploy from a branch**, **Branch** to `main`, and **Folder** to `/ (root)`.
3. No build step, framework, Node.js runtime, or server is required.
