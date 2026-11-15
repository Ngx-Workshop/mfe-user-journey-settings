import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterOutlet, type IsActiveMatchOptions } from '@angular/router';
import { SettingsViewModel } from './settings.view-model';
import { SignInMethodsViewModel } from './sign-in-methods.view-model';

@Component({
  selector: 'ngx-settings-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [SettingsViewModel, SignInMethodsViewModel],
  imports: [MatIcon, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="settings">
      <header class="settings__intro"><h1>Settings</h1></header>
      <div class="settings__layout">
        <nav class="settings__nav" aria-label="Settings sections">
          <ul>
            @for (section of sections; track section.label) {
              <li>
                <a [routerLink]="[section.path]" routerLinkActive="settings__link--active"
                   [routerLinkActiveOptions]="matchOptions" ariaCurrentWhenActive="page"
                   class="settings__link">
                  <mat-icon aria-hidden="true">{{ section.icon }}</mat-icon>
                  {{ section.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
        <div class="settings__panel">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      color: var(--ngx-color-text);
      font-family: var(--ngx-font-body, sans-serif);
    }
    .settings {
      box-sizing: border-box;
      max-width: 75rem;
      margin: 0 auto;
      padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 3.5vw, 2rem) 3rem;
    }
    .settings__intro { margin-bottom: 1.5rem; }
    h1 {
      margin: 0;
      font: 700 clamp(2rem, 1.6rem + 1.4vw, 3rem) / 1.14 var(--ngx-font-heading, monospace);
    }
    .settings__layout {
      display: grid;
      grid-template-columns: 15rem minmax(0, 1fr);
      gap: 1.125rem;
      align-items: start;
    }
    .settings__nav ul {
      display: grid;
      gap: .3rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .settings__link {
      display: flex;
      align-items: center;
      gap: .7rem;
      min-height: 2.75rem;
      padding: .3rem .7rem;
      border: 1px solid transparent;
      border-radius: .4rem;
      color: var(--ngx-color-text);
      text-decoration: none;
    }
    .settings__link mat-icon {
      flex: 0 0 auto;
      color: var(--ngx-color-muted);
    }
    .settings__link:hover, .settings__link--active {
      background: var(--ngx-color-surface-low);
      border-color: var(--ngx-color-border);
    }
    .settings__link--active {
      color: var(--ngx-color-primary);
      border-inline-start-color: var(--ngx-color-primary);
    }
    .settings__link--active mat-icon { color: inherit; }
    .settings__panel {
      box-sizing: border-box;
      min-width: 0;
      padding: clamp(1rem, 2.5vw, 1.5rem);
      border: 1px solid var(--ngx-color-border);
      border-top-color: color-mix(in srgb, var(--ngx-color-primary) 65%, var(--ngx-color-border));
      border-radius: .55rem;
      background: var(--ngx-color-surface);
    }
    @media (max-width: 760px) {
      .settings__layout { grid-template-columns: minmax(0, 1fr); }
      .settings__nav ul { display: flex; flex-wrap: wrap; gap: .35rem; }
      .settings__link { min-height: 2.4rem; font-size: .875rem; }
      .settings__link mat-icon { width: 1.125rem; height: 1.125rem; font-size: 1.125rem; }
    }
  `],
})
export class SettingsPage {
  protected readonly sections = [
    { label: 'General', path: './', icon: 'tune' },
    { label: 'Linked accounts', path: 'linked-accounts', icon: 'link' },
    { label: 'Appearance', path: 'appearance', icon: 'palette' },
    { label: 'Security', path: 'security', icon: 'shield' },
    { label: 'Terms and agreements', path: 'terms-and-agreements', icon: 'description' },
  ];

  protected readonly matchOptions: IsActiveMatchOptions = {
    paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored',
  };
}
