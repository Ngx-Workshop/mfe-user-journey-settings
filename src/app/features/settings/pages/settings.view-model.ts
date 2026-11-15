import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder } from '@angular/forms';
import type { UserMetadataDto } from '@tmdjr/user-metadata-contracts';
import { EMPTY, Subject, catchError, exhaustMap, finalize, map, startWith, switchMap, tap } from 'rxjs';
import { avatarUrl, profileChanges, profileDraft } from '../models/profile';
import { ProfileStore } from '../state/profile.store';

type ProfileLoad =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; profile: UserMetadataDto };

type SaveFeedback = { kind: 'saved' | 'error'; message: string };

@Injectable()
export class SettingsViewModel {
  private readonly store = inject(ProfileStore);
  private readonly reload$ = new Subject<void>();
  private readonly submit$ = new Subject<void>();
  private readonly savedDraft = signal(profileDraft());
  private readonly loadState = signal<ProfileLoad>({ status: 'loading' });
  private readonly savingState = signal(false);
  private readonly feedback = signal<SaveFeedback | null>(null);

  readonly loadStateView = this.loadState.asReadonly();
  readonly saving = this.savingState.asReadonly();
  readonly saveFeedback = this.feedback.asReadonly();

  private readonly forms = inject(FormBuilder).nonNullable;
  readonly form = this.forms.group({
    firstName: '',
    lastName: '',
    description: '',
    avatarUrl: this.forms.control('', {
      validators: control => {
        const value = String(control.value).trim();
        return value && value !== this.savedDraft().avatarUrl.trim() && !avatarUrl(value)
          ? { avatarUrl: true }
          : null;
      },
    }),
  });

  readonly draft = toSignal(this.form.valueChanges.pipe(map(() => this.form.getRawValue())), {
    initialValue: this.form.getRawValue(),
  });
  private readonly changes = computed(() => profileChanges(this.savedDraft(), this.draft()));
  readonly hasChanges = computed(() => Object.keys(this.changes()).length > 0);

  constructor() {
    this.reload$.pipe(
      startWith(undefined),
      switchMap(() => {
        this.loadState.set({ status: 'loading' });
        return this.store.load().pipe(
          tap(profile => this.applyProfile(profile)),
          catchError(error => {
            this.loadState.set({ status: 'error', message: this.errorMessage(error, 'load') });
            return EMPTY;
          }),
        );
      }),
      takeUntilDestroyed(),
    ).subscribe();

    this.submit$.pipe(
      exhaustMap(() => {
        this.form.markAllAsTouched();
        if (this.loadState().status !== 'ready' || !this.hasChanges() || this.form.invalid) {
          return EMPTY;
        }
        this.savingState.set(true);
        this.feedback.set(null);
        return this.store.save(this.changes()).pipe(
          tap(profile => {
            this.applyProfile(profile);
            this.feedback.set({ kind: 'saved', message: 'Profile saved.' });
          }),
          catchError(error => {
            this.feedback.set({ kind: 'error', message: this.errorMessage(error, 'save') });
            return EMPTY;
          }),
          finalize(() => this.savingState.set(false)),
        );
      }),
      takeUntilDestroyed(),
    ).subscribe();

    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.feedback.set(null));
  }

  retryLoad(): void {
    this.reload$.next();
  }

  save(): void {
    this.submit$.next();
  }

  discard(): void {
    this.form.reset(this.savedDraft());
  }

  private applyProfile(profile: UserMetadataDto): void {
    const saved = profileDraft(profile);
    this.savedDraft.set(saved);
    this.form.reset(saved);
    this.loadState.set({ status: 'ready', profile });
  }

  private errorMessage(error: unknown, operation: 'load' | 'save'): string {
    if (error instanceof HttpErrorResponse && (error.status === 401 || error.status === 403)) {
      return 'Your session may have expired. Sign in again and reopen Settings.';
    }
    return operation === 'load'
      ? 'We couldn’t load your profile. Try again.'
      : 'We couldn’t save your changes. Your edits are still here. Try again.';
  }
}
