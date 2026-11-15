# Feature: Settings sections and provider avatars

- FR-001 — Add General, Linked accounts, Appearance, Security, and Terms and agreements in a responsive settings navigation. The existing Settings URL opens General.
- FR-002 — Use the current user's Google or GitHub photo when no custom avatar is set. If both are available, use Google first. Use initials when photos are unavailable.
- FR-003 — Show the authenticated user's connected sign-in providers and whether password sign-in is available. Provide an error state when account data cannot be loaded.
- FR-004 — Show the current publication status of terms and privacy documents.

## Acceptance

- AC-001 — Links navigate between five sections, work with refresh and Back, and highlight the active section.
- AC-002 — A custom URL overrides provider photos. Clearing it restores the provider fallback. An unavailable image falls through to the next photo or initials.
- AC-003 — Provider status comes from an authenticated auth-service response. Existing connections remain visible even before their photo has been collected.
- AC-004 — Appearance operates independently. Legal status reflects the current product, with no fabricated documents or acceptance records.
