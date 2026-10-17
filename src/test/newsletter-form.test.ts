import { describe, expect, it, vi } from 'vitest';
import { submitNewsletter } from '../lib/newsletter';

function form(consent = true) {
  const f = document.createElement('form');
  f.innerHTML = '<input name="email" value=" PERSON@example.com "><input name="bot-field" value=""><input type="checkbox" name="consent" value="yes">';
  (f.elements.namedItem('consent') as HTMLInputElement).checked = consent;
  return f;
}
describe('Netlify newsletter submission', () => {
  it('encodes email and consent for Netlify Forms', async () => {
    const send = vi.fn(async () => ({ ok: true } as Response));
    await submitNewsletter(form(), send);
    const [url, options] = send.mock.calls[0] as unknown as [string, RequestInit];
    const body = options.body as URLSearchParams;
    expect(url).toBe('/'); expect(body.get('email')).toBe('person@example.com');
    expect(body.get('consent')).toBe('yes'); expect(body.get('consent-version')).toBe('sol9-newsletter-v1');
  });
  it('does not submit without consent', async () => {
    const send = vi.fn(); await expect(submitNewsletter(form(false), send)).rejects.toThrow(); expect(send).not.toHaveBeenCalled();
  });
  it('preserves the honeypot value for server spam filtering', async () => {
    const f = form(); (f.elements.namedItem('bot-field') as HTMLInputElement).value = 'bot';
    const send = vi.fn(async () => ({ ok: true } as Response)); await submitNewsletter(f, send);
    expect((send.mock.calls[0] as unknown as [string, RequestInit])[1].body?.toString()).toContain('bot-field=bot');
  });
  it('does not treat HTTP failure as a saved sign-up', async () => {
    await expect(submitNewsletter(form(), vi.fn(async () => ({ ok: false } as Response)))).rejects.toThrow('could not save');
  });
  it('reports network failure', async () => {
    await expect(submitNewsletter(form(), vi.fn(async () => { throw new Error('offline'); }))).rejects.toThrow();
  });
});
