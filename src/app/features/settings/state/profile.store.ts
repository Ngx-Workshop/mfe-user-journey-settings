import { Injectable, inject } from '@angular/core';
import { NgxUserMetadataService } from '@tmdjr/ngx-user-metadata';
import { tap } from 'rxjs';
import { ProfileApi } from '../api/profile.api';
import type { ProfilePatch } from '../models/profile';

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private readonly api = inject(ProfileApi);
  private readonly metadata = inject(NgxUserMetadataService);

  load() {
    return this.api.load().pipe(tap(profile => this.metadata.setUserMetadata(profile)));
  }

  loadSignInMethods() {
    return this.api.loadSignInMethods();
  }

  save(changes: ProfilePatch) {
    return this.api.save(changes).pipe(tap(profile => this.metadata.setUserMetadata(profile)));
  }
}
