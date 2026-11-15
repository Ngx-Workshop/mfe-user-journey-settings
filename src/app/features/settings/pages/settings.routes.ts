import type { Routes } from '@angular/router';
import { AppearanceSettings } from '../components/appearance-settings';
import { GeneralSettings } from './general-settings';
import { SignInSettings } from './sign-in-settings';
import { TermsSettings } from './terms-settings';

export const settingsRoutes: Routes = [
  { path: '', component: GeneralSettings, pathMatch: 'full' },
  { path: 'general', redirectTo: '', pathMatch: 'full' },
  { path: 'hello-world', redirectTo: '', pathMatch: 'full' },
  { path: 'linked-accounts', component: SignInSettings, data: { section: 'linked-accounts' } },
  { path: 'appearance', component: AppearanceSettings },
  { path: 'security', component: SignInSettings, data: { section: 'security' } },
  { path: 'terms-and-agreements', component: TermsSettings },
];
