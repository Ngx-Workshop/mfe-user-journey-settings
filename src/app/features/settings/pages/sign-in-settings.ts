import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';
import { NgxButton, NgxInlineStatus } from '@tmdjr/ngx-workshop-design-system';
import { avatarUrl } from '../models/profile';
import { providerNames, type SignInProvider } from '../models/sign-in-methods';
import { SignInMethodsViewModel } from './sign-in-methods.view-model';

@Component({
  selector: 'ngx-sign-in-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIcon, NgxButton, NgxInlineStatus],
  template: `
    <section aria-labelledby="sign-in-heading">
      <header class="sign-in__heading">
        <mat-icon aria-hidden="true">{{ security ? 'shield' : 'link' }}</mat-icon>
        <h2 id="sign-in-heading">{{ security ? 'Security' : 'Linked accounts' }}</h2>
      </header>

      @let summary = access.state();
      @switch (summary.status) {
        @case ('loading') {
          <p role="status">Loading your sign-in methods…</p>
        }
        @case ('error') {
          <p role="alert">Your sign-in methods are unavailable right now.</p>
          <button mat-stroked-button ngxButton shape="beveled" surface="outline" type="button" (click)="access.retry()">Try again</button>
        }
        @case ('ready') {
          @if (security) {
            <dl class="sign-in__list">
              <div class="sign-in__row">
                <dt>NGX Workshop password</dt>
                <dd>{{ summary.methods.hasPassword ? 'Enabled' : 'Not set' }}</dd>
              </div>
              <div class="sign-in__row">
                <dt>Connected sign-in methods</dt>
                <dd>{{ connectedNames() || 'None' }}</dd>
              </div>
            </dl>
            <p>Manage passwords and two-step verification for social sign-in in your provider’s account settings.</p>
          } @else {
            <ul class="sign-in__list">
              @for (account of accounts(); track account.provider) {
                <li class="sign-in__row">
                  @if (account.photo; as photo) {
                    <img class="sign-in__photo" [src]="photo" alt="" referrerpolicy="no-referrer"
                         (error)="hidePhoto(photo)" />
                  } @else {
                    <span class="sign-in__photo" aria-hidden="true">{{ account.name[0] }}</span>
                  }
                  <span>{{ account.name }}</span>
                  <ngx-inline-status class="sign-in__status"
                    [label]="account.connected ? 'Connected' : 'Not connected'"
                    [tone]="account.connected ? 'success' : 'neutral'" />
                </li>
              }
            </ul>
            @if (summary.methods.hasPassword && canConnect()) {
              <p>To connect Google or GitHub to your existing account, choose the provider at sign-in using the same verified email, then confirm your NGX Workshop password.</p>
              <a mat-stroked-button ngxButton shape="beveled" surface="outline" [href]="signInUrl">Go to sign-in</a>
            }
          }
        }
      }
    </section>
  `,
  styles: [`
    .sign-in__heading { display: flex; align-items: center; gap: 1rem; }
    .sign-in__heading mat-icon { color: var(--ngx-color-primary); }
    h2 { margin: 0; font: 600 1.2rem / 1.35 var(--ngx-font-heading, monospace); }
    p { color: var(--ngx-color-muted); line-height: 1.5; }
    p[role='alert'] { color: var(--ngx-color-error); }
    .sign-in__list { margin: 1.2rem 0 0; padding: 0; }
    .sign-in__row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: .5rem 1rem;
      min-height: 3.25rem;
      padding: .6rem 0;
      border-top: 1px solid var(--ngx-color-border);
    }
    .sign-in__photo {
      display: grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      object-fit: cover;
      background: var(--ngx-color-surface-high);
    }
    .sign-in__status, dd { margin: 0 0 0 auto; }
    dd { color: var(--ngx-color-muted); }
  `],
})
export class SignInSettings {
  protected readonly access = inject(SignInMethodsViewModel);
  protected readonly security = inject(ActivatedRoute).snapshot.data['section'] === 'security';
  protected readonly signInUrl = 'https://auth.ngx-workshop.io/login?' + new URLSearchParams({
    redirect: inject(DOCUMENT).location.href,
  });
  private readonly unavailablePhotos = signal<ReadonlySet<string>>(new Set());

  protected readonly accounts = computed(() => {
    const state = this.access.state();
    if (state.status !== 'ready') return [];
    const linked = state.methods.providers;
    const providers: SignInProvider[] = ['google', 'github'];
    if (linked.some(account => account.provider === 'apple')) providers.push('apple');
    return providers.map(provider => {
      const account = linked.find(entry => entry.provider === provider);
      const photo = account?.avatarUrl && avatarUrl(account.avatarUrl);
      return {
        provider,
        name: providerNames[provider],
        photo: photo && !this.unavailablePhotos().has(photo) ? photo : null,
        connected: Boolean(account),
      };
    });
  });

  protected readonly connectedNames = computed(() =>
    this.accounts().filter(account => account.connected).map(account => account.name).join(', '),
  );

  protected readonly canConnect = computed(() => this.accounts().some(account => !account.connected));

  protected hidePhoto(photo: string): void {
    this.unavailablePhotos.update(previous => new Set([...previous, photo]));
  }
}
