import type { UpdateUserMetadataDto, UserMetadataDto } from '@tmdjr/user-metadata-contracts';

type ProfileField = 'firstName' | 'lastName' | 'description' | 'avatarUrl';

export type ProfileDraft = Required<Pick<UpdateUserMetadataDto, ProfileField>>;
export type ProfilePatch = Pick<UpdateUserMetadataDto, ProfileField>;

const fields: ProfileField[] = ['firstName', 'lastName', 'description', 'avatarUrl'];

export function profileDraft(profile?: UserMetadataDto): ProfileDraft {
  return {
    firstName: profile?.firstName ?? '',
    lastName: profile?.lastName ?? '',
    description: profile?.description === 'No description provided' ? '' : profile?.description ?? '',
    avatarUrl: profile?.avatarUrl ?? '',
  };
}

export function profileChanges(saved: ProfileDraft, draft: ProfileDraft): ProfilePatch {
  const changes: ProfilePatch = {};
  for (const field of fields) {
    if (saved[field].trim() !== draft[field].trim()) {
      changes[field] = draft[field].trim();
    }
  }
  return changes;
}

export function avatarUrl(value: string): string | null {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}
