import {
  ChangeDetectionStrategy, Component, computed, input, output, signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { NgxButton, NgxInlineStatus } from '@tmdjr/ngx-workshop-design-system';
import { avatarUrl, type ProfileDraft } from '../models/profile';

@Component({
  selector: 'ngx-profile-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatIcon, MatInputModule, NgxButton, NgxInlineStatus],
  template: `
    <section aria-labelledby="profile-heading">
      <header class="profile__heading">
        <mat-icon class="profile__icon" aria-hidden="true">person</mat-icon>
        <div>
          <h2 id="profile-heading">Profile</h2>
          <p>Manage your name, photo and bio in NGX Workshop.</p>
        </div>
      </header>

      <form [formGroup]="form()" (ngSubmit)="saveRequested.emit()">
        <fieldset class="profile__fields" [disabled]="saving()" aria-label="Profile information">
          <div class="profile__identity">
            <div class="profile__avatar" aria-hidden="true">
              @if (photo(); as source) {
                <img [src]="source" alt="" referrerpolicy="no-referrer" (error)="markPhotoUnavailable(source)" />
              } @else if (initials()) {
                <span>{{ initials() }}</span>
              } @else {
                <mat-icon>person</mat-icon>
              }
            </div>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Avatar URL</mat-label>
              <input matInput formControlName="avatarUrl" type="url" inputmode="url"
                     placeholder="https://example.com/avatar.png" autocomplete="photo" />
              @if (form().controls.avatarUrl.hasError('avatarUrl')) {
                <mat-error>Enter a valid HTTPS image URL.</mat-error>
              } @else {
                <mat-hint>Optional. Leave blank to use a connected account photo.</mat-hint>
              }
            </mat-form-field>
          </div>

          <div class="profile__names">
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>First name</mat-label>
              <input matInput formControlName="firstName" autocomplete="given-name" />
            </mat-form-field>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Last name</mat-label>
              <input matInput formControlName="lastName" autocomplete="family-name" />
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" subscriptSizing="dynamic">
            <mat-label>Bio</mat-label>
            <textarea matInput formControlName="description" rows="4"
                      placeholder="Tell us a little about yourself"></textarea>
          </mat-form-field>
        </fieldset>

        <div class="profile__footer">
          <p class="profile__status" role="status">
            @if (saving()) { <ngx-inline-status label="Saving profile…" tone="info" /> }
            @else if (feedback()?.kind === 'saved') {
              <ngx-inline-status [label]="feedback()!.message" tone="success" />
            }
            @else if (hasChanges()) { <ngx-inline-status label="Unsaved changes" tone="warning" /> }
          </p>
          <div class="profile__actions">
            <button mat-button ngxButton shape="beveled" surface="outline" type="button" [disabled]="saving() || !hasChanges()"
                    (click)="discardRequested.emit()">Discard</button>
            <button mat-flat-button ngxButton shape="beveled" type="submit" [disabled]="saving() || !hasChanges()">
              Save changes
            </button>
          </div>
        </div>
        @if (feedback()?.kind === 'error') {
          <p class="profile__error" role="alert">
            <ngx-inline-status [label]="feedback()!.message" tone="error" />
          </p>
        }
      </form>
    </section>
  `,
  styles: [`
    :host { display: block; min-width: 0; }
    .profile__heading,
    .profile__identity,
    .profile__footer,
    .profile__actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .profile__icon { color: var(--ngx-color-primary); }
    h2 {
      margin: 0;
      font: 600 1.2rem / 1.35 var(--ngx-font-heading, monospace);
    }
    p { margin: .2rem 0 0; color: var(--ngx-color-muted); }
    .profile__fields {
      display: grid;
      gap: 1.4rem;
      min-width: 0;
      margin: 1.5rem 0;
      padding: 0;
      border: 0;
    }
    .profile__identity mat-form-field { flex: 1; min-width: 0; }
    .profile__avatar {
      display: grid;
      position: relative;
      place-items: center;
      flex: 0 0 4rem;
      height: 4rem;
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--ngx-color-primary) 55%, transparent);
      border-radius: 50%;
      color: var(--ngx-color-primary);
      background: color-mix(in srgb, var(--ngx-color-primary) 11%, var(--ngx-color-surface));
      font: 600 1.25rem / 1 var(--ngx-font-heading, monospace);
    }
    .profile__avatar img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .profile__names {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }
    textarea { resize: vertical; }
    .profile__footer {
      justify-content: space-between;
      flex-wrap: wrap;
      border-top: 1px solid var(--ngx-color-border);
      padding-top: 1rem;
    }
    .profile__status { margin: 0; font-size: .875rem; }
    .profile__actions { gap: .4rem; flex-wrap: wrap; margin-inline-start: auto; }
    .profile__error { margin-top: .8rem; color: var(--ngx-color-error); }
    @media (max-width: 530px) {
      .profile__names { grid-template-columns: minmax(0, 1fr); }
      .profile__identity { align-items: flex-start; }
      .profile__avatar { flex-basis: 3rem; height: 3rem; font-size: 1rem; }
    }
  `],
})
export class ProfileEditor {
  readonly form = input.required<FormGroup<{ [K in keyof ProfileDraft]: FormControl<string> }>>();
  readonly draft = input.required<ProfileDraft>();
  readonly providerPhotos = input<readonly string[]>([]);
  readonly saving = input.required<boolean>();
  readonly hasChanges = input.required<boolean>();
  readonly feedback = input<{ kind: 'saved' | 'error'; message: string } | null>(null);
  readonly saveRequested = output<void>();
  readonly discardRequested = output<void>();

  private readonly unavailablePhotos = signal<ReadonlySet<string>>(new Set());
  protected readonly photo = computed(() => {
    const unavailable = this.unavailablePhotos();
    return [this.draft().avatarUrl, ...this.providerPhotos()]
      .map(value => avatarUrl(value))
      .find(source => source && !unavailable.has(source)) ?? null;
  });

  protected markPhotoUnavailable(source: string): void {
    this.unavailablePhotos.update(previous => new Set([...previous, source]));
  }
  protected readonly initials = computed(() => {
    const { firstName, lastName } = this.draft();
    return [firstName, lastName]
      .map(name => Array.from(name.trim())[0] ?? '')
      .join('')
      .toLocaleUpperCase();
  });
}
