export type SignInProvider = 'google' | 'github' | 'apple';

export const providerNames: Record<SignInProvider, string> = {
  google: 'Google',
  github: 'GitHub',
  apple: 'Apple',
};

export interface SignInMethods {
  hasPassword: boolean;
  providers: Array<{ provider: SignInProvider; avatarUrl?: string }>;
}
