# Settings integration checklist

- Registry name: mfe-user-journey-settings
- Remote type: user journey with routes
- Admin shell path: /settings
- Production entry: https://beta.ngx-workshop.io/remotes/mfe-user-journey-settings/remoteEntry.js
- Local override: http://localhost:4201/remoteEntry.js
- Exports: ./Component (default App), ./Routes (named Routes)
- Deployment directory: /opt/mfe-remotes/mfe-user-journey-settings/

Use the authenticated shell to verify GET and PATCH /api/user-metadata. Use a
dedicated test account for an integration write. Check that account details
appear, a profile change survives reload, and the appearance controls agree
with the header's theme picker on the same origin.

## Account and avatar rollout

Deploy the auth service with GET /api/auth/sign-in-methods before using the
provider-backed sections in the hosted remote. The existing /api/auth/ proxy
forwards this path. The response contains `hasPassword: boolean` and
`providers: { provider: 'google' | 'github' | 'apple'; avatarUrl?: string }[]`.
Existing Google and GitHub accounts acquire their photos on the next successful
sign-in with the corresponding provider. General continues to support custom
photos and initials during an auth API outage. Terms and agreements awaits the
published document URLs.
