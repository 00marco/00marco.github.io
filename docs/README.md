# LivingNotes documentation

This directory separates current instructions from the history and evidence behind them.

## Current specifications

These are the instructions agents must follow today:

- [Product](specs/product.md) — purpose, mechanics, safety, and use cases
- [Brand](specs/brand.md) — personality, voice, vocabulary, and visual character
- [Market](specs/market.md) — audiences, positioning, price, platforms, and claims
- [Website](specs/website.md) — landing-page narrative, disclosure, and copy requirements
- [Engineering](specs/engineering.md) — website architecture, quality, privacy, and deployment

## Supporting layers

- [Decisions](decisions/README.md) explain meaningful changes to current direction.
- [Inbox](inbox/README.md) is Marco's unrestricted writing and image workspace.
- [Explorations](explorations/) preserve copy and audience variants without making them instructions.
- [Historical documents](historical/) preserve superseded source material.
- [`research/`](../research/README.md) contains evidence and analysis that may inform future decisions.

## Reconciliation rule

Inbox notes, research, explorations, and historical documents are deliberately non-authoritative. When they conflict with a current specification, an agent should not silently promote either direction. It should ask only if the conflict materially affects behavior, safety, pricing, public claims, or implementation.

Agents must also ask before adding materially new guidance to the current product, brand, market, or website specifications when that guidance was inferred from prompting or research. If Marco states something that contradicts current guidance, the contradiction must be surfaced and consolidated explicitly rather than silently overwritten.

By default, statements Marco makes in chat belong in internal documentation, not public copy. Durable and non-conflicting direction may be added to the appropriate current specification; uncertain or exploratory thinking belongs in the [inbox](inbox/README.md). Public copy must be based on current specifications and accepted decisions unless Marco explicitly directs that particular chat content into the copy.
