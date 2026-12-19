import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NgxButton } from '@tmdjr/ngx-workshop-design-system';
import { ProfileEditor } from '../components/profile-editor';
import { SettingsViewModel } from './settings.view-model';
import { SignInMethodsViewModel } from './sign-in-methods.view-model';

@Component({
  selector: 'ngx-general-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIcon, ProfileEditor, NgxButton],
  template: `
    @let state = vm.loadStateView();
    <div [attr.aria-busy]="state.status === 'loading'">
      @switch (state.status) {
        @case ('loading') {
          <p class="general__message" role="status">Loading your profile…</p>
        }
        @case ('error') {
          <h2>Profile</h2>
          <p class="general__message" role="alert">{{ state.message }}</p>
          <button mat-stroked-button ngxButton shape="beveled" surface="outline" type="button" (click)="vm.retryLoad()">Try again</button>
        }
        @case ('ready') {
          <ngx-profile-editor
            [form]="vm.form"
            [draft]="vm.draft()"
            [providerPhotos]="access.providerPhotos()"
            [saving]="vm.saving()"
            [hasChanges]="vm.hasChanges()"
            [feedback]="vm.saveFeedback()"
            (saveRequested)="vm.save()"
            (discardRequested)="vm.discard()"
          />
          <section class="general__account" aria-labelledby="account-heading">
            <header class="general__heading">
              <mat-icon aria-hidden="true">badge</mat-icon>
              <h2 id="account-heading">Account</h2>
            </header>
            <dl class="general__details">
              <div>
                <dt>Sign-in email</dt>
                <dd>{{ state.profile.email || 'Unavailable' }}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{{ roleLabel(state.profile.role) }}</dd>
              </div>
            </dl>
          </section>
        }
      }
    </div>
  `,
  styles: [`
    .general__account {
      border-top: 1px solid var(--ngx-color-border);
      margin-top: 1.5rem;
      padding-top: 1.3rem;
    }
    .general__heading { display: flex; gap: 1rem; align-items: center; }
    .general__heading mat-icon { color: var(--ngx-color-primary); }
    h2 { margin: 0; font: 600 1.2rem / 1.35 var(--ngx-font-heading, monospace); }
    .general__details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
      gap: .75rem;
      margin: .95rem 0 0;
    }
    dt, .general__message { color: var(--ngx-color-muted); }
    dt { font-size: .875rem; }
    dd { margin: .25rem 0 0; overflow-wrap: anywhere; }
    .general__message[role='alert'] { color: var(--ngx-color-error); }
  `],
})
export class GeneralSettings {
  protected readonly vm = inject(SettingsViewModel);
  protected readonly access = inject(SignInMethodsViewModel);

  protected roleLabel(role: string | undefined): string {
    switch (role) {
      case 'admin': return 'Administrator';
      case 'publisher': return 'Publisher';
      case 'regular': return 'Member';
      default: return 'Unavailable';
    }
  }
}
