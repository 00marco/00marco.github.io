---
status: current
owner: Marco
last_updated: 2026-12-05
---

# Product specification

## Purpose

LivingNotes is a notes app for keeping track of more subjects than one person can hold in active attention at once. It should let attention move without making every return feel like starting over.

The product explores whether a modest, understandable system can support continuity across dozens of ongoing interests without requiring the user to design and maintain a heavyweight knowledge-management system.

The canonical internal thesis is:

> Can thoughtful design and a little gamification make large personal collections manageable without complex setup or compute-heavy infrastructure—and therefore without requiring a subscription?

This is an internal product and business question, not approved public copy. The core value should not depend on continuously analyzing note contents with expensive computation.

## Internal theses

- Stable spatial arrangement can help a large collection become familiar.
- Plants can compress note-level activity into a readable overview.
- Gentle, playful interactions may create reasons to revisit older writing.
- Flexible tools already let users construct hierarchies; a coherent, built-in game layer is harder for users to reproduce themselves and may be the stronger product differentiator.
- Organization supports the game layer by giving its rules and effects stable objects to act on. The hierarchy is necessary infrastructure, not the entire innovation.
- Designed interactions can ask the user to re-encounter and interpret older notes instead of outsourcing that work to compute-intensive automated analysis.
- The user should remain responsible for interpreting their writing; the product should not depend on opaque analysis to make the collection useful.
- A product that avoids costly content-processing infrastructure may be able to remain commercially viable without recurring subscription revenue.
- Memory and retention benefits remain hypotheses, not guaranteed outcomes or public promises.

## Product model

- The garden is the unifying model for organization, recognition, visible state, and playful return mechanics rather than a decorative theme.
- Sections contain plants.
- Plants contain related notes.
- Subjects remain in stable places unless the user moves them.
- Plant growth and appearance may reflect activity and accumulated conditions.
- Decay is one experimental return mechanic, not the permanent essence or complete mechanic set.
- Notes currently support up to 1,000 characters. The former 200-character constraint is superseded.

## Experimental mechanics

LivingNotes may test playful or game-like mechanics that make returning feel different from ordinary retrieval. Game design can be central to the product's differentiation while individual mechanics remain understandable, low pressure, and subordinate to the user's writing.

These mechanics are not decorative extras. They are part of the low-infrastructure product strategy: rather than paying a service to continually interpret the archive, LivingNotes can design small activities that help the user look, recognize, repair, sort, connect, or reconsider for themselves.

Conditions may be discovered over time rather than exhaustively advertised. The app must explain an effect when the user encounters it, including what changes, what does not, and how the user may respond.

Do not turn the product into a scoreboard, competitive game, streak system, overdue queue, recall test, or productivity dashboard.

## Writing safety

- Automated mechanics must never delete, truncate, corrupt, or restrict access to writing.
- Decay and similar conditions may change presentation or plant state only.
- The original writing must remain readable and recoverable.
- Users are never required to repair every note or clear every condition.
- A changed plant is an invitation, not evidence of failure or danger.

## Supported uses

LivingNotes may support developing thoughts, projects, learning, references, recipes, lists, quotations, definitions, reflections, research, and everyday details. Marketing may test different use-case emphases without narrowing the product to a single customer behavior.

People may store exact or sensitive material, but LivingNotes should not promote itself as archival, legal, medical, financial, password, or security-critical storage.

## Product boundary

LivingNotes is a focused personal notes tool, not an all-purpose workspace, team database, permanent archive, formal study system, or automatic substitute for the user's judgment.
