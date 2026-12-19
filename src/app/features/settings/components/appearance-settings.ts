import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ThemePickerService } from '@tmdjr/ngx-theme-picker';
import { NgxButton } from '@tmdjr/ngx-workshop-design-system';

@Component({
  selector: 'ngx-appearance-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIcon, MatButtonModule, NgxButton],
  template: `
    <section aria-labelledby="appearance-heading">
      <header class="appearance__heading">
        <mat-icon aria-hidden="true">palette</mat-icon>
        <div>
          <h2 id="appearance-heading">Appearance</h2>
          <p>Saved in this browser.</p>
        </div>
      </header>

      <fieldset class="appearance__choices">
        <legend>Theme</legend>
        <div class="appearance__grid">
          @for (theme of themes; track theme.name) {
            <button mat-stroked-button ngxButton shape="beveled" surface="outline" motion="none" type="button" class="appearance__choice"
                    [attr.aria-pressed]="picker.currentTheme() === theme.name"
                    (click)="picker.userSelectedTheme.set(theme.name)">
              <span class="appearance__swatch" [style.background-color]="theme.color"></span>
              {{ theme.displayName }}
            </button>
          }
        </div>
      </fieldset>

      <fieldset class="appearance__choices" [disabled]="darkOnly()">
        <legend>Color mode</legend>
        <div class="appearance__grid">
          <button mat-stroked-button ngxButton shape="beveled" surface="outline" motion="none" type="button" class="appearance__choice"
                  [attr.aria-pressed]="!isDark()" (click)="picker.darkMode.set(false)">
            <mat-icon aria-hidden="true">light_mode</mat-icon> Light
          </button>
          <button mat-stroked-button ngxButton shape="beveled" surface="outline" motion="none" type="button" class="appearance__choice"
                  [attr.aria-pressed]="isDark()" (click)="picker.darkMode.set(true)">
            <mat-icon aria-hidden="true">dark_mode</mat-icon> Dark
          </button>
        </div>
      </fieldset>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .appearance__heading { display: flex; align-items: center; gap: 1rem; }
    .appearance__heading mat-icon { color: var(--ngx-color-primary); }
    h2 { margin: 0; font: 600 1.2rem / 1.35 var(--ngx-font-heading, monospace); }
    p { margin: .2rem 0 0; color: var(--ngx-color-muted); }
    .appearance__choices { border: 0; padding: 0; margin: 1.3rem 0 0; min-width: 0; }
    .appearance__choices legend {
      padding: 0;
      margin-bottom: .55rem;
      color: var(--ngx-color-muted);
      font-size: .875rem;
    }
    .appearance__grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(112px, 100%), 1fr));
      gap: .45rem;
    }
    .appearance__choice {
      display: flex;
      align-items: center;
      gap: .5rem;
      min-height: 2.625rem;
      padding: .35rem .55rem;
      text-align: start;
      border: 1px solid var(--ngx-color-border);
      border-radius: var(--ngx-radius, 4px);
      background: var(--ngx-color-surface-low);
      color: var(--ngx-color-text);
      font: inherit;
      font-size: .875rem;
      cursor: pointer;
    }
    .appearance__choice[aria-pressed='true'] {
      border-color: var(--ngx-color-primary);
      background: color-mix(in srgb, var(--ngx-color-primary) 10%, var(--ngx-color-surface));
      color: var(--ngx-color-primary);
    }
    .appearance__choice:not(:disabled):hover {
      border-color: var(--ngx-color-primary);
    }
    .appearance__choice:focus-visible { outline-offset: 3px; }
    .appearance__choice:disabled { cursor: default; }
    .appearance__choice:disabled[aria-pressed='false'] { opacity: .55; }
    .appearance__choice mat-icon { width: 1rem; height: 1rem; font-size: 1rem; }
    .appearance__swatch {
      flex: 0 0 .7rem;
      height: .7rem;
      border-radius: 50%;
      border: 1px solid var(--ngx-color-border);
    }
  `],
})
export class AppearanceSettings {
  protected readonly picker = inject(ThemePickerService);
  protected readonly themes = ThemePickerService.THEMES;
  protected readonly darkOnly = computed(() => this.picker.currentTheme() === 'neutral');
  protected readonly isDark = computed(() => this.darkOnly() || this.picker.darkMode());
}
