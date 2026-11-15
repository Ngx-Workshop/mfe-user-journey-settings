import type { Route } from '@angular/router';
import App from './app';
import { settingsRoutes } from './features/settings/pages/settings.routes';

export const Routes: Route[] = [
  { path: '', component: App, children: settingsRoutes },
];
