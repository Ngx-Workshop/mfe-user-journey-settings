import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SettingsPage } from './features/settings/pages/settings.page';

@Component({
  selector: 'mfe-user-journey-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SettingsPage],
  template: '<ngx-settings-page />',
  styles: [':host { display: block; }'],
})
export class App {}
export default App;
