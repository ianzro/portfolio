export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
export const HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
export const MIN_SUBMIT_MS = 3000;

export const LIMITS = {
  name: 80,
  email: 120,
  company: 200,
  message: 2000,
  messageMin: 8
} as const;

export function web3formsKey() {
  return (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'b1a9f6a6-4dd1-4180-ba1b-6dc1c5ef18b4').trim();
}

export function contactEmail() {
  return String.fromCharCode(105, 97, 110, 122, 114, 111, 64, 108, 105, 118, 101, 46, 99, 111, 109);
}

export function mailtoHref(subject?: string, body?: string) {
  const parts = [`mailto:${contactEmail()}`];
  const query: string[] = [];
  if (subject) query.push(`subject=${encodeURIComponent(subject)}`);
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  if (query.length) parts.push(`?${query.join('&')}`);
  return parts.join('');
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
