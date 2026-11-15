# Handoff: User settings

Status: Implemented and verified in the local admin override
Spec: [spec.md](spec.md)
Plan: [plan.md](plan.md)
Tasks: [tasks.md](tasks.md)
Updated: 2026-11-14

Settings replaces the example document catalog at /settings. Users can update
names, bio and HTTPS avatar URLs, view sign-in email and role, and change the
workspace appearance on the current browser. The old hello-world child URL
redirects to the Settings root.

| Check | Result |
| --- | --- |
| Node 22/npm 10 clean offline install | Passed |
| Architecture guard and app/spec TypeScript checks | Passed |
| Optimized production build with license artifact | Passed |
| Dev bundle script tests | 2 passed |
| Chrome specs compiled with Angular and run using a temporary Jasmine runner | 4 passed, including failed-save retry, changed-field PATCH, and theme persistence |
| Standard Angular CLI Karma command | Aborted on this Mac with exit 134 before running specs |
| Signed-in admin shell with the localhost override | Profile, account and appearance rendered at /settings. Draft change and discard worked without submitting. |

A live PATCH can be verified with a dedicated test account. The test suite used
HTTP doubles for writes. Narrow layout is implemented with CSS breakpoints and
was not visually checked on a narrow viewport.

The local override serves the verified federation build. A dev:bundle watcher
started before the Webpack changes should be restarted before further rebuilds.
The changes require no new gateway route. See [architecture](../../docs/architecture.md)
and [integration](../../WORKSHOP.md) for the endpoints and shared packages.
