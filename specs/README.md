# Feature specifications

Keep implementation context in this repository so future agents can resume work
without the original conversation or other repository checkouts.

Use the [workflow](../.specify/README.md) and its templates. Create a folder such
as `001-document-search/` for actual feature work, then update the index
below with relative links. A feature folder contains `spec.md`, `plan.md`,
`tasks.md`, and `handoff.md`; add supporting research/contracts only when useful.

| Feature | Status | Spec | Plan | Tasks | Handoff |
| --- | --- | --- | --- | --- | --- |
| 001 MVVM starter | Complete | [Spec](001-mvvm-starter/spec.md) | [Plan](001-mvvm-starter/plan.md) | [Tasks](001-mvvm-starter/tasks.md) | [Handoff](001-mvvm-starter/handoff.md) |
| 002 User settings | Implemented | [Spec](002-user-settings/spec.md) | [Plan](002-user-settings/plan.md) | [Tasks](002-user-settings/tasks.md) | [Handoff](002-user-settings/handoff.md) |
| 003 Settings sections and provider avatars | Implemented locally | [Spec](003-settings-sections/spec.md) | [Plan](003-settings-sections/plan.md) | [Tasks](003-settings-sections/tasks.md) | [Handoff](003-settings-sections/handoff.md) |

Keep one row per feature, retain completed records for rationale, and update
status when work changes. Select work from the user's request and this index;
the largest folder number is not automatically the active feature.

- [004-static-deployment-cleanup](004-static-deployment-cleanup/spec.md): Static deployment cleanup; helper tests, Actions rollout and live Nginx entrypoints verified.
