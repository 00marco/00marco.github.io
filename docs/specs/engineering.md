---
status: current
owner: Marco
last_updated: 2026-12-05
---

# Website engineering specification

## Scope

This document governs the LivingNotes marketing website in this repository. It does not define implementation rules for the separate application codebase.

## Architecture

- The site is a static Astro project deployed through GitHub Pages.
- Keep public URLs, launch configuration, and operational setup documented in the root [`README.md`](../../README.md).
- Prefer simple, dependency-light implementations appropriate to a small static site.
- Preserve the established responsive design and use real product assets only when approved; placeholders are acceptable during copy and layout studies.

## Quality

- Support current mobile, tablet, and desktop layouts.
- Keep semantic headings, accessible labels, keyboard usability, reduced-motion behavior, and readable contrast.
- Avoid unintended horizontal scrolling on mobile.
- Reserve image dimensions to prevent layout shift and use lazy loading below the fold.
- Run `npm run build` after implementation changes.

## Local repository safety

- Keep shared hooks under `.githooks/` and install them explicitly with `npm run hooks:install`.
- Pre-commit checks must remain fast and operate on staged content: likely secrets, private keys, forbidden files, large additions, JSON syntax, merge markers, whitespace, and relative Markdown links.
- Pre-push checks may scan the full tracked repository and must run the production build.
- Keep the baseline hook implementation dependency-free and offline using Node and Git already required by the project.
- Local hooks are a safety net, not a substitute for review or hosted branch protection, and may be bypassed intentionally with Git's `--no-verify` option.
- Do not add network-dependent vulnerability checks to the local hook path. Online advisory or PR checks may be added separately later.

## Privacy and claims

- Do not add analytics, trackers, hosted forms, or external services without an explicit product decision.
- Keep support, terms, price, platform availability, and purchase language consistent with current specifications and the eventual App Store listing.
- Never infer application behavior from marketing copy when the application implementation is the source of truth; surface material mismatches.

## Documentation

- Follow the authority and update rules in [`AGENTS.md`](../../AGENTS.md).
- Use standard Markdown links so documentation works in GitHub, local editors, and Obsidian.
- Keep generated output and personal Obsidian configuration untracked.

## Commit and push approval

- Ask Marco immediately before each individual commit and include a quick overview of the staged changes plus the proposed commit message.
- Ask Marco separately immediately before each individual push, after the commit has succeeded, and include a quick overview of what will be pushed and the destination branch.
- Do not rely on blanket, standing, inferred, or previously used permission for either action.
- Preparing changes, staging files, and running validation do not authorize committing or pushing them.
