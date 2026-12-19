# Development and verification

## Build toolchain compatibility

Keep `@angular-devkit/build-angular` pinned to `21.2.26` and the npm webpack
override at `5.105.2`. Builder `21.2.28` uses webpack `5.112.0`, whose federation
identifiers break `license-webpack-plugin@4.0.2` with an undefined `trim` error.
Both pins keep one compatible webpack runtime. Keep license extraction enabled;
validate a normal production build and non-empty `3rdpartylicenses.txt` before
removing these pins after an upstream fix.
Regenerate the lockfile with CI's Node 22/npm 10, then verify with `npm ci`;
npm 11 can omit optional peer entries required by npm 10.

Use Node 22 (CI baseline) and the committed lockfile. Private registry access may
be needed for npm ci; no sibling repository is required.

| Purpose | Command | Notes |
| --- | --- | --- |
| Install | `npm ci` | Uses existing dependency versions |
| Architecture | `npm run check:architecture` | Folder/API/state/inline/BEM/typed-code guard; >230 component lines requests review |
| Dev server | `npm start` | Port 4201; no backend supplied |
| Local bundle | `npm run dev:bundle` | Production watch + static CORS server; avoid competing servers |
| Bundle runner tests | `node --test testing/scripts/dev-bundle.test.mjs` | Startup and child-process supervision; no server or build required |
| Build | `npm run build` | Production federation bundle |
| Isolated build | `npm run build -- --output-path dist/starter-verification` | Avoid overwriting an existing watcher output |
| Tests | `npm test -- --watch=false --browsers=ChromeHeadless` | HTTP doubles; set CHROME_BIN when needed |
| Types | `npx tsc --noEmit --noUnusedLocals --noUnusedParameters -p tsconfig.app.json` | Source types/unused symbols |

Specs are under testing/app and use synthetic profile records. See the
[testing guide](../testing/README.md).
The bundle runner uses only Node built-ins and must remain self-contained when
copied into generated remotes.

## Verification and automation

Architecture checks complement compiler/tests and do not replace full lint or code
review. The lightweight script checks explicit source conventions, not every
semantic dependency. CI runs architecture checks, ChromeHeadless tests and a
production build. Deployment also runs the architecture guard before building.
Auth/gateway/host integration must be verified separately with test records.
No end-to-end framework or general-purpose lint dependency is introduced.

For UI changes inspect loading, retry, validation, save feedback, keyboard
submission and narrow layouts. The static bundle server does not proxy /api.
The settings journey specs exercise the released panel/buttons/statuses together
with the real form, all child routes, save retry, avatars and Appearance controls.
Federated light/dark scope, detached overlays and cross-remote isolation require
separate guarded browser checks with synthetic APIs; unit/build success alone
does not certify the mounted host.

Current design-system slice: architecture and strict source types passed; the
focused real form/route suite passed 7 tests and both isolated production builds
succeeded. Guarded mounted diagnostics reached all five standalone and federated
sections, real theme choices, save failure/retry/success, retained drafts and
390px layouts. Discard resets native fields before a zoneless render updates
disabled buttons: the diagnostic observed both commands disabled within 18ms
against the synthetic saved profile. The browser check retains a bounded 2s
disabled-state assertion, not a delay or a forced focus/state change.

External icon-font requests are blocked, never fetched, during guarded checks.
They require exact source URL/request-failure correlation. Development-host
composition is not production-host certification; rapid route-transition
overlap and full theme-family palette parity remain separate gates.
Use the signed-in host with a local override for localhost:4201/remoteEntry.js.
Restart the watch process after changes to federation or Angular build config.

Production HTML leaves the standalone icon font link to the browser. The
build can finish without fetching Google Fonts.
