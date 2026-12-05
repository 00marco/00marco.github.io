# LivingNotes landing page

The static marketing site for LivingNotes, built with [Astro](https://astro.build/) and deployed to [00marco.github.io](https://00marco.github.io/) through GitHub Pages.

Current product, brand, market, website, and engineering guidance is indexed in the [LivingNotes documentation](docs/README.md). Agents working in this repository must also follow [`AGENTS.md`](AGENTS.md).

Homepage copy iterations are preserved in [`docs/explorations/homepage-copy/`](docs/explorations/homepage-copy/README.md) so previous directions remain available without competing with current specifications.

## Local development

This project requires Node.js 24 or newer. npm is included with Node.js.

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

## Local Git safety checks

Install the repository's dependency-free Git hooks once after cloning:

```sh
npm run hooks:install
```

The pre-commit hook checks staged files for likely secrets, private keys, forbidden files, oversized additions, invalid JSON, merge markers, whitespace errors, and broken relative Markdown links. The pre-push hook repeats the repository-wide checks and runs the production build.

Run either check manually with `npm run check:staged` or `npm run check:repo`. The checks run locally and offline using the repository's required Node and Git versions.

The generated site is written to `dist/`. Pushes to `main` build and deploy that directory through `.github/workflows/astro.yaml`.

Preview the production build locally with:

```sh
npm run preview
```

## Launch configuration

LivingNotes is intended for iPhone, iPad, and Mac. When the App Store listing is ready, set `APP_STORE_URL` in `src/config.ts` and update the launch badges in `src/pages/index.astro` to links. Do not claim that one purchase unlocks every platform until universal purchase is configured in App Store Connect.

The support inbox is also configured in `src/config.ts`. The support and terms pages both use that value.

## Public URLs

- `/` — LivingNotes landing page
- `/support/` — customer support contact and basic troubleshooting
- `/terms/` — basic website and app-use terms
- `/404.html` — branded not-found page

The included terms are a plain starter, not jurisdiction-specific legal advice. Have qualified counsel review them before relying on them as a custom legal agreement or App Store EULA.

## Editing and replacing images

Browser-ready image assets live in `public/images/` and are organized by role:

```text
public/images/
  devices/                 transparent iPhone, iPad, and Mac cutouts
  landing/
    games/                 Decay, repair, and interaction assets
    spatial-order/         section and collection overviews
    visible-change/        plant-state animations and posters
    visual-system/         cards and information-model assets
  plants/                  individual transparent plant states
  social/                  sharing previews
```

Principal paths, dimensions, and accessible descriptions are configured in `src/config.ts` under `SITE_ASSETS`. Source/reference screenshots that should not ship with the website live in `design/reference/screens/`.

### Fastest replacement workflow

1. Open the existing file from its section folder in `public/images/`.
2. Make your edits, or place your replacement artwork into a document with the same canvas dimensions.
3. Export it back into the same section folder with the exact same filename, replacing the old exported file.
4. For JPEGs, export in sRGB at roughly 82–88% quality. For the phone cutout, export as PNG with transparency enabled.
5. Run `npm run dev` and refresh the browser. If the old image is cached, do a hard refresh.
6. Run `npm run build` before deploying.

Keeping the same filename and dimensions means no code changes are needed. If you change either, edit the corresponding `src`, `width`, and `height` values in `SITE_ASSETS` inside `src/config.ts`. Width and height should match the exported pixel dimensions; Astro uses them to reserve the correct layout space while the image loads.

The four `landing/games/decay-step-*.png` files use the same transparent `917 × 1715` phone framing as `landing/games/livingnotes-decay-cutout.png`. Keep the pixels outside the physical phone transparent when replacing them. Step 1 should show the yellow plant state, step 2 the affected note, step 3 the caterpillar and hold instruction, and step 4 the same note repaired.

Keep layered Photoshop working files outside `public/`—for example in a local `design-source/` folder—and export only flattened web assets into `public/images/`. Files inside `public/` are copied directly into the deployed website.

The large plant grid in the third section is not an image. Its plants, labels, colors, spacing, and fade are generated in `src/pages/index.astro`; edit `collectionNames` near the top of that file to change its labels.

The plant grid uses the transparent exports in `public/images/plants/`, copied from `ExportedAssets/Plants/`. The page deterministically shuffles foliage stages 0, 2, 3, 4, and 5 across all 5 pot designs, so the arrangement looks varied without jumping around between page loads. Foliage stage 1 is intentionally excluded. Four spaced-out plants use the 10%, 25%, 50%, and 100% decay exports, six additional plants have a randomized selection of yellow leaves, and four hybrids combine the exported pots with the LivingNotes logo seedling.
