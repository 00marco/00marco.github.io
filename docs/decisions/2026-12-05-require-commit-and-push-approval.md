---
date: 2026-12-05
status: accepted
affects:
  - ../../AGENTS.md
  - ../specs/engineering.md
---

# Require approval for every commit and push

## Decision

Agents must ask Marco immediately before every individual Git commit and ask again immediately before every individual push.

Commit and push permissions are separate, single-use approvals. Earlier blanket authorization, previous approvals, or permission for one action must not be carried forward to another.
