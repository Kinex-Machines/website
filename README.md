# Kinex Machines

Company introduction and information pages for [kinexmachines.com](https://kinexmachines.com).

## Development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The build prerenders the homepage, Privacy, Terms and Imprint. Content and native links work without JavaScript. Page transitions respect reduced-motion preferences.

Main files:

- `src/App.tsx`: homepage copy and layout.
- `src/intro.css`: typography, responsive layout and transitions.
- `src/content.ts`: company contact configuration.
- `src/components/LegalPage.tsx`: information pages.
- `src/legal.ts`: routes and page metadata.
- `scripts/prerender.mjs`: static HTML generation.

## Deployment

GitHub Actions builds and deploys `dist/` to GitHub Pages on pushes to `main`. The workflow can also be run manually. The custom domain is `kinexmachines.com`.

Domain DNS:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | kinex-machines.github.io |

Email DNS records are managed separately. GitHub Pages manages the site's TLS certificate. Enable Enforce HTTPS in Pages settings after the certificate is issued.

## Assets

The site uses the Kinex mark and a local Manrope font. The font's license is in `public/fonts/OFL.txt`. The repository's MIT license does not replace the font license.

The social preview is `public/media/kinex-social-preview.png`, a 1200 by 630 image generated from those assets. Regenerate it with `python scripts/render_social_preview.py` after installing Python Playwright and its Chromium browser. Set `CHROMIUM_PATH` only when selecting an existing browser installation.
