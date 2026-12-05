---
date: 2026-12-05
status: accepted
affects:
  - ../specs/engineering.md
---

# Use dependency-free local Git safety hooks

## Decision

Use versioned native Git hooks and Node scripts already supported by the repository. Fast staged checks run before commits; full repository checks and the Astro production build run before pushes.

The setup remains explicit through `npm run hooks:install` rather than executing automatically during dependency installation.

## Why

This provides offline protection against common accidental leaks, oversized files, generated artifacts, broken documentation, and broken builds without adding another package manager or hook framework.
