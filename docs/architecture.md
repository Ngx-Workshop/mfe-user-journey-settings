# Architecture and external context

This remote owns personal profile editing, account details and workspace
appearance. The host owns navigation and authentication. The user metadata
service owns persistence and access control.

## Source map

| Path under src/app | Responsibility |
| --- | --- |
| app.ts, app.routes.ts, app.config.ts | Public federation entry points and standalone bootstrap |
| features/settings/api/profile.api.ts | Typed, stateless HTTP requests |
| features/settings/state/profile.store.ts | Server communication and synchronization with the shared NgxUserMetadataService cache |
| features/settings/pages/settings.view-model.ts | Scoped profile load/save state, typed form, baseline and draft |
| features/settings/pages/settings.page.ts | Settings navigation, route outlet and scoped view model providers |
| features/settings/pages | General, linked accounts, security and terms views |
| features/settings/components | Profile editing and browser appearance |
| features/settings/models/profile.ts | DTO mapping, changed fields and avatar URL validation |

Live values are fetched when Settings opens. Reads use switchMap and saves use
exhaustMap. Both subscriptions are scoped to the view model. Save replaces
shared metadata with the response. A failed write leaves the draft available
for retry. The patch contains changed fields only, with explicit blank strings
for values the user clears.

## Federation and providers

The remote exposes ./Component (named/default App) and ./Routes (named Routes)
through remoteEntry.js. The empty child path opens General. Linked accounts, Appearance, Security and
Terms and agreements are child routes of the same layout. The hello-world and
general aliases redirect to the journey root. The layout keeps the General draft
alive during settings navigation.

The host supplies HttpClient and its session interceptor. The remote consumes
the shell's Angular 21.1.0, RxJS 7.8.2, NgxUserMetadataService 21.0.7 and
ThemePickerService 21.0.6 as shared singletons. Angular core/rxjs-interop is
also shared so the remote's lifecycle helpers use the host injection context.
The standalone app config provides HTTP and emits the design-system theme.
The App route host separates the outer `ngx-learner-theme` semantic scope from
the inner `ngx-design-system` Material adapter supplied by the workshop shell.
Standalone builds emit the released full theme once; federation does not import
that global stylesheet. The design-system package 21.0.11 is a strict singleton.

The settings layout uses the released `NgxPanel` around its existing child outlet,
with an empty heading/eyebrow to preserve the native Settings h1 and child h2s.
Profile commands, retry/sign-in links and Appearance choices use `NgxButton`
on real Material buttons. Profile feedback and connection labels use
`NgxInlineStatus`; existing status/alert containers retain announcement ownership.
Forms, disabled fieldsets, avatar validation/fallback, section links and drafts
remain owned by their original components and view models.

## External contracts

| Method | Browser path | Contract |
| --- | --- | --- |
| GET | /api/user-metadata | Current signed-in user's UserMetadataDto |
| PATCH | /api/user-metadata | Changed firstName, lastName, description and avatarUrl, returning the saved profile |
| GET | /api/auth/sign-in-methods | Current account password capability and linked provider names with optional avatar URLs |

The profile uses @tmdjr/user-metadata-contracts 0.0.46. The service resolves
account identity from the session. The email displayed here comes from sign-in
and role changes are owned by the admin workflow. The UI translates the
service's default description to an empty bio and previews HTTPS avatars.
A custom URL wins, followed by the connected Google photo, GitHub photo and
initials. The auth service stores provider photos independently of the custom
profile URL and updates them at provider sign-in.

Appearance uses the theme picker's existing browser storage on the current
origin. Changes apply immediately, independently of profile saving.

See [integration](../WORKSHOP.md) for the local override and deployment paths.
