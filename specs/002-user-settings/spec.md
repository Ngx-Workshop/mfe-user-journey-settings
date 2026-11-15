# Feature: User settings

Status: Implemented
Feature ID: 002-user-settings
Created: 2026-11-14

The Settings link currently opens a starter document catalog. A signed-in user
needs one place to manage their workshop profile and browser appearance.

- FR-001 — Load the current profile at the Settings root. Show the sign-in
  email and role as account details.
- FR-002 — Edit first name, last name, bio and avatar URL. Preview the avatar
  with an initials fallback. Save changed fields only and allow discarding edits.
- FR-003 — Offer the shell's palettes and light/dark mode. Changes apply
  immediately and persist in the current browser.
- FR-004 — Provide labeled controls, keyboard access, responsive layout and
  clear progress and error messages.

## Acceptance scenarios

- AC-001 — At /settings the signed-in user's data appears. Failed reads offer
  retry. Accounts with blank profile values can start editing immediately.
- AC-002 — An edit updates the preview. Invalid new avatar URLs are flagged.
  A failed save keeps the draft for retry. A successful save refreshes shared
  profile state. Discard restores saved values. Clearing an optional value works.
- AC-003 — Theme changes use the same picker state as the host header. Neutral
  remains dark. Appearance controls remain available during a profile load error.
- AC-004 — Narrow views stack the profile and account panels with no horizontal
  scroll. Status messages and field errors are exposed to assistive technology.

The profile is scoped by the authenticated session. Sign-in email comes from
authentication and can be refreshed by metadata upsert. Role is admin-managed.
