import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'ngx-terms-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIcon],
  template: `
    <section aria-labelledby="terms-heading">
      <header class="terms__heading">
        <mat-icon aria-hidden="true">description</mat-icon>
        <h2 id="terms-heading">Terms and agreements</h2>
      </header>
      <p>Terms of service and the privacy policy aren’t available in Settings yet.</p>
    </section>
  `,
  styles: [`
    .terms__heading { display: flex; align-items: center; gap: 1rem; }
    .terms__heading mat-icon { color: var(--ngx-color-primary); }
    h2 { margin: 0; font: 600 1.2rem / 1.35 var(--ngx-font-heading, monospace); }
    p { margin-bottom: 0; line-height: 1.5; color: var(--ngx-color-muted); }
  `],
})
export class TermsSettings {}
