# Hollis & Rye: one page website template

A one page website for a small business, with every section on one scrolling page and a menu that jumps between them. Plain HTML and CSS, no build step. The demo is a fictional upholstery workshop.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-one-page)

## What's included

- Sticky menu with anchor links to every section, the current section marked as you scroll, and a Menu button on phones
- Hero with a hand-built SVG illustration (no stock photos)
- Services, recent work with captions, a four-step process, a price guide table, about, opening hours and address
- Quote request form that posts to any form service, or opens the visitor's email app when none is set
- SEO: title, description, Open Graph and Twitter tags, LocalBusiness structured data, `sitemap.xml`, `robots.txt`, SVG favicon
- Self-hosted fonts (Gloock and Karla), no third-party scripts, no tracking
- Responsive down to 360px, visible focus styles, skip link, reduced motion respected

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

There's nothing to build. The files in this folder are the site.

## Make it yours

- **Text, prices, hours and address:** all in `index.html`, section by section, in the order they appear. The business details for search engines are in the `application/ld+json` block in the `<head>`.
- **Quote form:** set `data-endpoint` on the `<form class="quote-form">` tag to your form service's address (Formspree, Basin, a Supabase function or similar). It receives a normal form POST. Left empty, the form opens the visitor's email app with their message filled in, addressed to `data-email`.
- **Colours and fonts:** the variables at the top of `styles.css`. The accent is `--accent`; the swatch colours are `--ochre`, `--teal`, `--linen` and `--rust`. Fonts are in `fonts/` (SIL Open Font License, see the `OFL-*.txt` files); swap the `@font-face` rules to use others.
- **Pictures:** the SVGs in `images/`. Replace them with your own photos (keep the `alt` text accurate) or edit the colours inside them.
- **Your address on the web:** replace `https://www.hollisandrye.example/` in `index.html` (canonical and Open Graph tags), `robots.txt` and `sitemap.xml`. Replace `images/og.png` (1200x630) for social cards.

## Deploy

Click the **Deploy to Cloudzyro** button above, or push your own copy to GitHub and connect it in the Cloudzyro console. No build command is needed: the folder is served as static files.

## Stack

- HTML, CSS and a few lines of plain JavaScript (`script.js`) for the menu and form
- [serve](https://github.com/vercel/serve) for local preview only

## License

MIT, see [LICENSE](./LICENSE).
