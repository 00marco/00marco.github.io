# Marco's documentation inbox

This is an unrestricted workspace for rough notes, pasted references, screenshots, sketches, and ideas that may later affect LivingNotes.

Inbox material is user-authored evidence, not a current specification. Agents must preserve it and reconcile it explicitly before promoting a durable direction into [`docs/specs/`](../specs/).

## Write in Obsidian

1. Open the repository root as an Obsidian vault.
2. Create notes in [`notes/`](notes/).
3. In **Settings → Files and links**, set the attachment folder to `docs/inbox/images`.
4. Use ordinary Markdown links and image embeds so the same files work in Obsidian, GitHub, and agent tools.

Personal `.obsidian/` settings are ignored by Git. Inbox notes and images are tracked so they can be shared with agents and preserved over time.

## Optional note metadata

```yaml
---
status: inbox
created: 2026-12-05
reconciled: false
---
```

## Reconciliation workflow

When asked to process an inbox note, an agent should:

1. Extract proposed decisions and their supporting context.
2. Compare them with current specifications.
3. Ask about contradictions that materially affect behavior, safety, pricing, public claims, or implementation.
4. Update the relevant specifications.
5. Create decision records for meaningful changes.
6. Preserve the original note and add links to the resulting specifications or decisions.
