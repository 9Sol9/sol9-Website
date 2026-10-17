const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Netlify Forms owns storage and platform spam filtering. This client-side
// helper improves validation and feedback; it is not a server rate limiter.
export async function submitNewsletter(form: HTMLFormElement, send: typeof fetch = fetch) {
  const fields = new FormData(form);
  const email = String(fields.get('email') || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email) || fields.get('consent') !== 'yes') {
    throw new Error('Please enter a valid email and agree to receive SOL9 updates.');
  }
  const body = new URLSearchParams();
  body.set('form-name', 'notify');
  body.set('email', email);
  body.set('consent', 'yes');
  body.set('consent-version', 'sol9-newsletter-v1');
  // Preserve the actual honeypot value so Netlify can reject bot submissions.
  body.set('bot-field', String(fields.get('bot-field') || ''));
  const response = await send('/', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body,
  });
  if (!response.ok) throw new Error('We could not save your sign-up. Please try again.');
}
