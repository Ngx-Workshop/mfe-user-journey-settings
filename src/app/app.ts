import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SettingsPage } from './features/settings/pages/settings.page';

@Component({
  selector: 'mfe-user-journey-settings',
  host: { class: 'ngx-learner-theme' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SettingsPage],
  template: '<div class="ngx-design-system"><ngx-settings-page /></div>',
  styles: [`
    :host { display: block; min-width: 0; }
    .ngx-design-system {
      background: var(--ngx-color-canvas);
      color: var(--ngx-color-text);
      font-family: var(--ngx-font-body);
    }
  `],
})
export class App {}
export default App;
