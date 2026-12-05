# LivingNotes agent guidance

Before changing this repository, read [`docs/README.md`](docs/README.md) and the current specifications relevant to the task.

## Authority

Use this precedence when sources disagree:

1. The user's latest explicit instruction.
2. Current specifications in [`docs/specs/`](docs/specs/).
3. Accepted decisions in [`docs/decisions/`](docs/decisions/README.md).
4. Inbox notes, research, and explorations.
5. Historical documents and old implementation.

Research, inbox notes, explorations, and historical files provide context. They do not override a current specification without explicit reconciliation.

## Working rules

- Do not add or materially change product, brand, market, or website guidance based only on an agent's interpretation of prompting, research, or exploratory discussion. Ask Marco to approve the proposed addition before promoting it into a current specification.
- When a new user statement contradicts or materially reframes stored guidance, show the conflict and ask Marco how the directions should be consolidated before editing the current specifications.
- Update the relevant specification after Marco explicitly establishes or approves a durable direction.
- Update implementation and documentation together when a request affects both.
- Create a decision record only for a meaningful change, clarification, or reversal that future agents may need to understand.
- Ask the user when a contradiction would materially change product behavior, safety, pricing, public claims, or implementation. Do not interrupt for harmless wording differences.
- Keep each rule in one canonical specification. Link to it rather than copying it into several documents.
- When processing an inbox note, preserve the original, compare it with current specifications, surface material contradictions, then link it to any resulting specification or decision.
- Mention specification and decision changes in the final handoff.

## Validation

For website changes, run `npm run build`. For documentation reorganizations, also verify relative Markdown links and search for obsolete paths.
