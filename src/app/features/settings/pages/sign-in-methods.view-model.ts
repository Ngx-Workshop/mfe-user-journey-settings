import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import type { SignInMethods } from '../models/sign-in-methods';
import { ProfileStore } from '../state/profile.store';

type AccountAccess =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; methods: SignInMethods };

@Injectable()
export class SignInMethodsViewModel {
  private readonly profile = inject(ProfileStore);
  private readonly refresh$ = new Subject<void>();

  readonly state = toSignal(this.refresh$.pipe(
    startWith(undefined),
    switchMap(() => this.profile.loadSignInMethods().pipe(
      map((methods): AccountAccess => ({ status: 'ready', methods })),
      catchError(() => of<AccountAccess>({ status: 'error' })),
      startWith<AccountAccess>({ status: 'loading' }),
    )),
  ), { requireSync: true });

  readonly providerPhotos = computed(() => {
    const state = this.state();
    if (state.status !== 'ready') return [];
    return ['google', 'github'].flatMap(provider => {
      const photo = state.methods.providers.find(account => account.provider === provider)?.avatarUrl;
      return photo ? [photo] : [];
    });
  });

  retry(): void {
    this.refresh$.next();
  }
}
