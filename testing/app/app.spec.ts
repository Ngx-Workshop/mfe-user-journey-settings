import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ThemePickerService } from '@tmdjr/ngx-theme-picker';
import { NgxUserMetadataService } from '@tmdjr/ngx-user-metadata';
import type { UserMetadataDto } from '@tmdjr/user-metadata-contracts';
import { Routes } from '../../src/app/app.routes';

const endpoint = '/api/user-metadata';
const signInMethods = '/api/auth/sign-in-methods';
const githubAvatar = 'https://example.invalid/github.png';
const googleAvatar = 'https://example.invalid/google.png';
const profile: UserMetadataDto = {
  _id: 'test-record',
  uuid: 'test-user',
  role: 'publisher',
  email: 'test@example.com',
  firstName: 'Taylor',
  lastName: 'Lee',
  description: 'Learning Angular',
  __v: 0,
};

describe('User settings journey', () => {
  let http: HttpTestingController;
  let fixture: RouterTestingHarness;
  let page: HTMLElement;
  let access: ReturnType<HttpTestingController['expectOne']>;

  const loadAccess = () => {
    access.flush({ hasPassword: false, providers: [{ provider: 'github' }] });
    fixture.detectChanges();
  };

  const button = (label: string) =>
    Array.from(page.querySelectorAll('button')).find(item => item.textContent?.trim() === label)!;

  function edit(selector: string, value: string): void {
    const field = page.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
    field.value = value;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.removeItem(ThemePickerService.THEME_STRORAGE_KEY);
    localStorage.removeItem(ThemePickerService.DARK_MODE_STRORAGE_KEY);
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'settings', children: Routes }]),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = await RouterTestingHarness.create('/settings');
    page = fixture.routeNativeElement!;
    access = http.expectOne({ url: signInMethods, method: 'GET' });
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem(ThemePickerService.THEME_STRORAGE_KEY);
    localStorage.removeItem(ThemePickerService.DARK_MODE_STRORAGE_KEY);
    document.documentElement.removeAttribute('data-ngx-theme');
  });

  it('loads the current account and retries an unavailable read', () => {
    loadAccess();
    expect(page.querySelector('h1')?.textContent).toBe('Settings');
    expect(page.classList.contains('ngx-learner-theme')).toBeTrue();
    expect(page.querySelector('.ngx-design-system ngx-settings-page ngx-panel router-outlet')).not.toBeNull();
    expect(page.querySelector('ngx-panel mat-card-subtitle')?.textContent?.trim()).toBe('');
    expect(page.textContent).not.toContain('Workshop module');
    expect(page.querySelector('nav[aria-label="Settings sections"] a')?.getAttribute('aria-current')).toBe('page');
    expect(page.textContent).toContain('Loading your profile');
    http.expectOne({ url: endpoint, method: 'GET' }).flush(null, {
      status: 503, statusText: 'Unavailable',
    });
    fixture.detectChanges();
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('couldn’t load');
    expect(page.querySelector('a[href="/settings/appearance"]')).toBeTruthy();
    button('Try again').click();
    http.expectOne({ url: endpoint, method: 'GET' }).flush(profile);
    fixture.detectChanges();
    expect(page.textContent).toContain(profile.email!);
    expect(page.textContent).toContain('Publisher');
    expect(page.querySelector<HTMLInputElement>('input[autocomplete="given-name"]')?.value).toBe('Taylor');
    expect(page.querySelector<HTMLInputElement>('input[autocomplete="family-name"]')?.value).toBe('Lee');
    expect(page.querySelector('input[autocomplete="photo"]')?.getAttribute('type')).toBe('url');
    expect(Array.from(page.querySelectorAll('mat-label'), label => label.textContent?.trim()))
      .toEqual(['Avatar URL', 'First name', 'Last name', 'Bio']);
    expect(page.querySelector('input[type="email"], input[formcontrolname="role"]')).toBeNull();
    expect(button('Save changes').disabled).toBeTrue();
  });

  it('sends changed editable fields only and retains the draft on failure', () => {
    loadAccess();
    http.expectOne(endpoint).flush(profile);
    fixture.detectChanges();

    edit('input[autocomplete="given-name"]', ' Jordan ');
    edit('textarea', '');
    expect(page.querySelector('[role="status"] ngx-inline-status')?.getAttribute('data-tone')).toBe('warning');
    expect(page.querySelector('[role="status"]')?.textContent).toContain('Unsaved changes');
    button('Save changes').click();
    button('Save changes').click();
    const request = http.expectOne({ url: endpoint, method: 'PATCH' });
    expect(request.request.body).toEqual({ firstName: 'Jordan', description: '' });
    fixture.detectChanges();
    expect(page.querySelector<HTMLFieldSetElement>('fieldset[aria-label="Profile information"]')?.disabled).toBeTrue();
    expect(button('Save changes').disabled).toBeTrue();
    expect(button('Discard').disabled).toBeTrue();
    expect(page.querySelector('[role="status"]')?.textContent).toContain('Saving profile');
    expect(page.querySelector('[role="status"] ngx-inline-status')?.getAttribute('data-tone')).toBe('info');

    request.flush(null, { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Your edits are still here');
    expect(page.querySelector('[role="alert"] ngx-inline-status')?.getAttribute('data-tone')).toBe('error');
    expect(page.querySelector<HTMLFieldSetElement>('fieldset[aria-label="Profile information"]')?.disabled).toBeFalse();
    expect(button('Save changes').disabled).toBeFalse();
    expect(button('Discard').disabled).toBeFalse();
    expect(page.querySelector<HTMLTextAreaElement>('textarea')?.value).toBe('');
    expect(page.textContent).toContain('JL');

    button('Save changes').click();
    const updated = { ...profile, firstName: 'Jordan', description: '' };
    http.expectOne({ url: endpoint, method: 'PATCH' }).flush(updated);
    fixture.detectChanges();

    expect(page.querySelector('[role="status"]')?.textContent).toContain('Profile saved.');
    expect(page.querySelector('[role="status"] ngx-inline-status')?.getAttribute('data-tone')).toBe('success');
    expect(button('Save changes').disabled).toBeTrue();
    expect(TestBed.inject(NgxUserMetadataService).userMetadata()).toEqual(updated);
  });

  it('validates new avatar URLs and discards edits back to persisted values', () => {
    loadAccess();
    http.expectOne(endpoint).flush({ ...profile, avatarUrl: 'http://legacy.example.com/photo.png' });
    fixture.detectChanges();
    edit('input[type="url"]', 'http://example.com/new photo');
    button('Save changes').click();
    fixture.detectChanges();
    http.expectNone({ url: endpoint, method: 'PATCH' });
    expect(page.querySelector('mat-error')?.textContent).toContain('HTTPS');
    expect(page.querySelector('.profile__avatar img')).toBeNull();
    expect(page.querySelector('.profile__avatar')?.textContent).toContain('TL');

    button('Discard').click();
    fixture.detectChanges();
    expect(page.querySelector<HTMLInputElement>('input[type="url"]')?.value)
      .toBe('http://legacy.example.com/photo.png');
    expect(button('Save changes').disabled).toBeTrue();
  });

  it('uses the shared theme picker on the Appearance route', async () => {
    loadAccess();
    const pendingProfile = http.expectOne(endpoint);
    await fixture.navigateByUrl('/settings/appearance');
    const picker = TestBed.inject(ThemePickerService);
    button('Teal').click();
    button('dark_mode Dark').click();
    fixture.detectChanges();

    expect(picker.currentTheme()).toBe('teal');
    expect(picker.darkMode()).toBeTrue();
    expect(document.documentElement.dataset['ngxTheme']).toBe('teal-dark');
    expect(localStorage.getItem(ThemePickerService.THEME_STRORAGE_KEY)).toBe('teal');

    button('Neutral (dark)').click();
    fixture.detectChanges();
    expect(button('light_mode Light').matches(':disabled')).toBeTrue();
    expect(document.documentElement.dataset['ngxTheme']).toBe('neutral');
    pendingProfile.flush(profile);
  });

  it('routes all five sections, preserves a draft, and exposes current-page links', async () => {
    loadAccess();
    http.expectOne(endpoint).flush(profile);
    fixture.detectChanges();
    edit('textarea', 'Unsaved draft');

    const linked = page.querySelector<HTMLAnchorElement>('a[href="/settings/linked-accounts"]')!;
    linked.click();
    await fixture.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/settings/linked-accounts');
    expect(linked.getAttribute('aria-current')).toBe('page');
    const connectionStates = Array.from(page.querySelectorAll('.sign-in__row'), row => [
      row.querySelector(':scope > span:not([aria-hidden])')?.textContent?.trim(),
      row.querySelector('ngx-inline-status')?.textContent?.trim(),
      row.querySelector('ngx-inline-status')?.getAttribute('data-tone'),
    ]);
    expect(connectionStates)
      .toEqual([['Google', 'Not connected', 'neutral'], ['GitHub', 'Connected', 'success']]);

    await fixture.navigateByUrl('/settings/security');
    expect(page.textContent).toContain('NGX Workshop password');
    expect(page.textContent).toContain('Not set');
    await fixture.navigateByUrl('/settings/terms-and-agreements');
    expect(page.querySelector('h2')?.textContent).toBe('Terms and agreements');
    await fixture.navigateByUrl('/settings/hello-world');
    expect(TestBed.inject(Router).url).toBe('/settings');
    expect(page.querySelector<HTMLTextAreaElement>('textarea')?.value).toBe('Unsaved draft');
  });

  it('falls back from a custom photo through Google and GitHub to initials', () => {
    const customAvatar = 'https://example.invalid/custom.png';
    access.flush({
      hasPassword: false,
      providers: [
        { provider: 'github', avatarUrl: githubAvatar },
        { provider: 'google', avatarUrl: googleAvatar },
      ],
    });
    http.expectOne(endpoint).flush({ ...profile, avatarUrl: customAvatar });
    fixture.detectChanges();

    const photo = () => page.querySelector<HTMLImageElement>('.profile__avatar img');
    expect(photo()?.getAttribute('src')).toBe(customAvatar);
    expect(photo()?.getAttribute('referrerpolicy')).toBe('no-referrer');
    expect(photo()?.getAttribute('alt')).toBe('');
    edit('input[type="url"]', '');
    expect(photo()?.getAttribute('src')).toBe(googleAvatar);
    photo()?.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(photo()?.getAttribute('src')).toBe(githubAvatar);
    photo()?.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(photo()).toBeNull();
    expect(page.querySelector('.profile__avatar')?.textContent).toContain('TL');
  });

  it('retries linked-account loading and retains the security and terms child headings', async () => {
    const pendingProfile = http.expectOne(endpoint);
    access.flush(null, { status: 503, statusText: 'Unavailable' });
    await fixture.navigateByUrl('/settings/linked-accounts');
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('sign-in methods are unavailable');
    button('Try again').click();
    http.expectOne(signInMethods).flush({
      hasPassword: true, providers: [{ provider: 'github' }],
    });
    fixture.detectChanges();
    expect(page.querySelector('h2')?.textContent).toBe('Linked accounts');
    expect(page.querySelector('[role="alert"]')).toBeNull();
    await fixture.navigateByUrl('/settings/security');
    expect(page.querySelector('h2')?.textContent).toBe('Security');
    expect(page.querySelector('dd')?.textContent).toBe('Enabled');
    await fixture.navigateByUrl('/settings/terms-and-agreements');
    expect(page.querySelector('h2')?.textContent).toBe('Terms and agreements');
    expect(page.querySelector('nav a[aria-current="page"]')?.textContent).toContain('Terms and agreements');
    pendingProfile.flush(profile);
  });
});
