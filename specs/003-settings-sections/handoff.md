# Handoff: Settings sections and provider avatars

Status: Implemented locally. Auth rollout and hosted sign-in acceptance pending.

General remains the Settings landing page. The other four sections have named
child routes and the General form survives navigation between sections. Photos
fall back from a custom URL to Google, GitHub, then initials. Linked accounts and
Security consume the authenticated sign-in methods response. Terms and agreements
shows the availability of the documents.

| Check | Result |
| --- | --- |
| Remote production build, TypeScript, architecture guard | Passed |
| Chrome with temporary Jasmine runner | All six specs passed, including bookmarks, active links, draft retention and photo fallback |
| Local standalone bundle | All five links appeared and Appearance opened via the sidebar |
| Auth production build and Jest | Passed, 14 Jest tests |
| Auth provider suite | Six cases passed. Three HTTP cases could not start a socket in the workspace sandbox. |
| Authenticated host | The admin tab redirected to sign-in after reload. No authenticated hosted OAuth or photo test completed. |

The local override bundle has been refreshed. Deploy service-auth, then sign in
again with Google or GitHub to collect the provider's photo. The legal documents
need published URLs before they can be surfaced here. See the [rollout contract](../../WORKSHOP.md).
