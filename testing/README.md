# Settings tests

Run the browser specs with `npm test -- --watch=false --browsers=ChromeHeadless`.
The app spec renders the Settings journey with HTTP doubles and verifies
profile loading/retry, draft/discard, validation, PATCH and shared appearance.

Specs live under testing/app and run outside production source. Run
`node --test testing/scripts/dev-bundle.test.mjs` for bundle runner coverage.
