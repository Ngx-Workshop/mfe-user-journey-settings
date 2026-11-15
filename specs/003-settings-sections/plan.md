# Implementation plan

- Build a RouterOutlet layout under the existing federation App. Register child
  routes for bookmarked sections and keep the profile view model scoped to the
  layout so drafts survive section changes. Reuse the appearance component.
- Extend the auth producer's verified Google and GitHub sign-in and existing
  password-link flow to store optional provider photos. Request Google's profile
  scope. Expose provider names, optional photo URLs and password capability
  from GET /api/auth/sign-in-methods; publish the small response shape in the
  integration docs. The auth repository does not currently publish settings DTOs.
- Preserve the metadata API and custom avatar. Resolve preview fallbacks from
  connected providers without copying provider URLs into the profile.
- Verify focused auth tests and builds, settings route/rendering specs and the
  local shell override. Live provider behavior depends on deployment and re-sign-in.
