import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { UserMetadataDto } from '@tmdjr/user-metadata-contracts';
import type { ProfilePatch } from '../models/profile';
import type { SignInMethods } from '../models/sign-in-methods';

@Injectable({ providedIn: 'root' })
export class ProfileApi {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/user-metadata';

  load() {
    return this.http.get<UserMetadataDto>(this.url);
  }

  loadSignInMethods() {
    return this.http.get<SignInMethods>('/api/auth/sign-in-methods');
  }

  save(changes: ProfilePatch) {
    return this.http.patch<UserMetadataDto>(this.url, changes);
  }
}
