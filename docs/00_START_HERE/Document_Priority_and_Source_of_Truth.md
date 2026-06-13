---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Document Priority and Source of Truth

## Canonical priority order

1. **This file**
2. `CODEX_MASTER_BUILD_BRIEF.md`
3. `../02_Product/PRD_Product_Requirements_Document.md`
4. `../02_Product/Market_Leader_Total_Product_DoD.md`
5. `../04_Technical/Technical_Architecture_Spec.md`
6. `../04_Technical/Data_Model.md`
7. `../04_Technical/SQL_Schema_v1.sql`
8. `../04_Technical/API_Specification.md`
9. `../05_Delivery/Build_Order_and_First_10_PRs.md`
10. `../06_QA/Acceptance_Criteria.md`
11. `../06_QA/Definition_of_Done.md`

## Binding product decisions

- The first build is **private market-complete**, not public SaaS.
- Echo Groove is the first live artist and the showcase theme.
- All market-version product functions should exist for private use.
- Do not build public signup, billing, support tooling, or open customer onboarding yet.
- Architecture must be future multi-artist ready using `artist_id` and clean boundaries.
- The core USP is **Upload once. Launch everywhere.**
- The user experience must be **Calm Autopilot UX**.
- Manual download/fallback must always work even when social APIs fail.
- Failed promo rendering or social publishing must never block website release publishing.
- No destructive/public/social action may happen without explicit user confirmation.
- All important outputs need previews before publish/download/schedule.

## Conflict resolution

If documents conflict, choose:

1. safety
2. private market-complete workflow integrity
3. release workflow usability
4. performance
5. accessibility
6. visual polish
7. future SaaS optionality

## Implementation rule
Codex should implement the smallest vertical slice that advances the full release workflow, not isolated modules that cannot be used end-to-end.
