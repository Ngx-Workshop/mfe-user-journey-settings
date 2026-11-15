# mfe-user-journey-settings

The NGX Workshop settings remote lets signed-in users update their profile,
view account details and customize the workspace theme.

## Development

Use Node.js 22 and install from the committed lockfile.

```sh
npm ci
npm run dev:bundle
npm run check:architecture
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

Open [Settings](https://admin.ngx-workshop.io/settings) with the local remote
override pointing to http://localhost:4201/remoteEntry.js.

See [architecture](docs/architecture.md), [development](docs/development.md)
and the [integration checklist](WORKSHOP.md).
