# Implementation plan: User settings

The starter has a /hello-world child route and CRUD for example documents.
App and Routes stay public through their existing federation exposures. The empty
child path renders Settings and the old path redirects to it.

| Requirement | Implementation |
| --- | --- |
| FR-001 | settings/api calls GET /api/user-metadata using the host HTTP client. settings/state publishes server results through the shared NgxUserMetadataService. |
| FR-002 | settings/pages hosts a scoped view model with a typed form, changed-field mapping and safe avatar URLs. Profile and account presentations use inline views. PATCH /api/user-metadata returns the saved profile. |
| FR-003 | The appearance panel uses ThemePickerService 21.0.6, shared with the admin shell. |
| FR-004 | Material forms and controls inherit shell design tokens. The layout stacks at narrow widths. |

Use published metadata DTOs. Treat missing fields as blank inputs. Only the four
editable fields are included in PATCH. Replaceable reads use switchMap, saves
use exhaustMap and the page owns subscription lifetimes. The API and metadata
store own no form state. Federation still relies on the host for session HTTP.

Verify with the architecture guard, TypeScript, Karma HTTP doubles, the
production build and the running development override in the admin shell.
