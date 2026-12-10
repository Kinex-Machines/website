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

Source code lives in `Kinex-Machines/website`. GitHub Pages serves the compiled site from the `codex/pages-release` branch of `Kinex-Machines/kinex-machines.github.io` at `kinexmachines.com`. The publishing repository was separated after the original repository's deployment queue became stuck.

To publish an already-verified local build using your configured Git credentials:

```sh
npm run build
node scripts/publish-static.mjs
```

The publisher uses a separate temporary Git index and leaves the working tree and its index intact. It publishes only the current site's files. Research material and unused assets are excluded. Pushing that branch triggers GitHub's built-in Pages deployment. A source-only push to `main` does not publish the website; run the commands above after verifying changes.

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

The ASCII scene sits directly below the description and matches the text column width. It uses the MIT-licensed I2RT YAM model from MuJoCo Menagerie, with six workstations on desktop and two on phones, and faint workstation outlines. Each station performs a different illustrated task: block transfer, stacking, peg insertion, part inspection, button pressing, or sliding a part along a guide. The source revision and license are in `public/licenses/yam-model.txt`. To regenerate the artwork, run `python scripts/prepare_yam_model.py`, serve the repository on `127.0.0.1:5191`, then run `python scripts/render_ascii_arms.py` in an environment with Playwright installed. The renderer script uses the locally installed Chromium path; adjust that path on another machine. Model files are cached in `work/yam-model`; the scene is in `scripts/ascii-yam-render.html` and task paths, props and offline inverse kinematics are in `scripts/yam-tasks.mjs`. Export records path-fitting errors in `work/yam-tasks/motion-report.json`. These are artwork animations, not hardware controllers or validated robot policies.

`AsciiRobotics.tsx` plays the generated 144 text frames at 20 fps. The desktop artwork uses a 320-by-60 character grid; phones use 160 by 48. Each frame has aligned monochrome and red-object text layers, derived from the rendered materials so parts stay correctly occluded by the arms. Red distinguishes the handled parts, stacked blocks and button from the neutral robots and fixtures. Animation data is a separate JSON asset, fetched only when the scene is visible. Motion stops offscreen or in a hidden tab and respects reduced-motion and data-saving preferences. Server-rendered stills remain available without JavaScript or if the motion download fails. Three.js and the original model meshes are used only by the artwork generator, not by the page. The older pixel artwork remains in `public/art` for reference.
