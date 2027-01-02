'use client';

import HCaptcha from '@hcaptcha/react-hcaptcha';
import { FormEvent, useRef, useState } from 'react';
import {
  HCAPTCHA_SITEKEY,
  LIMITS,
  MIN_SUBMIT_MS,
  WEB3FORMS_URL,
  isValidEmail,
  mailtoHref,
  web3formsKey
} from '../lib/contact';
import { track } from '../lib/analytics';
import { MailLink } from './MailLink';

type Status = { type: 'ok' | 'err' | 'info'; text: string } | null;

export function ContactForm({ subject = 'Software help' }: { subject?: string }) {
  const accessKey = web3formsKey();
  const startedAt = useRef(Date.now());
  const captchaRef = useRef<HCaptcha | null>(null);
  const startedForm = useRef(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  function onInteract() {
    if (!startedForm.current) {
      startedForm.current = true;
      track('form_start');
    }
    if (accessKey) setShowCaptcha(true);
  }

  function fallbackMailto(name: string, email: string, stuck: string, company: string) {
    const body = [
      'Hi Ian,',
      '',
      name ? `My name is ${name}.` : '',
      email ? `You can reply to ${email}.` : '',
      company ? `Website or company: ${company}` : '',
      '',
      stuck,
      ''
    ].filter((line, index, lines) => line !== '' || lines[index - 1] !== '').join('\n');
    window.location.assign(mailtoHref(subject, body));
    setStatus({ type: 'info', text: 'This opens your email app. Nothing is sent until you send it.' });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const stuck = String(data.get('message') || '').trim();
    const botcheck = data.get('botcheck');

    if (botcheck) {
      setStatus({ type: 'ok', text: "Got it. I'll reply by email." });
      return;
    }
    if (!name || name.length > LIMITS.name) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'Add your name.' });
      return;
    }
    if (!email || email.length > LIMITS.email || !isValidEmail(email)) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'Add an email I can reply to.' });
      return;
    }
    if (company.length > LIMITS.company) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'That website or company name is a bit long.' });
      return;
    }
    if (stuck.length < LIMITS.messageMin) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'Say what is stuck, even in a sentence.' });
      return;
    }
    if (stuck.length > LIMITS.message) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'That is a bit long. Trim it and try again.' });
      return;
    }
    if (Date.now() - startedAt.current < MIN_SUBMIT_MS) {
      track('form_submit_error', { reason: 'validation' });
      setStatus({ type: 'err', text: 'Give it a second, then try again.' });
      return;
    }

    if (!accessKey) {
      fallbackMailto(name, email, stuck, company);
      return;
    }

    const token = captchaToken || String(data.get('h-captcha-response') || '');
    if (showCaptcha && !token) {
      track('form_submit_error', { reason: 'captcha' });
      setStatus({ type: 'err', text: 'Please tick the check below.' });
      return;
    }

    setSending(true);
    setStatus({ type: 'info', text: 'Sending…' });

    try {
      const payload: Record<string, string> = {
        access_key: accessKey,
        subject,
        from_name: 'ianzro.com',
        name,
        email,
        message: stuck
      };
      if (company) payload.company = company;
      if (token) payload['h-captcha-response'] = token;

      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (json.success === true) {
        form.reset();
        setCaptchaToken('');
        captchaRef.current?.resetCaptcha();
        setStatus({ type: 'ok', text: "Got it. I'll reply by email." });
        track('generate_lead');
      } else {
        track('form_submit_error', { reason: 'server' });
        setStatus({ type: 'err', text: 'Could not send. Try again, or email me instead.' });
        captchaRef.current?.resetCaptcha();
        setCaptchaToken('');
      }
    } catch {
      track('form_submit_error', { reason: 'network' });
      setStatus({ type: 'err', text: 'Could not send. Try again, or email me instead.' });
    } finally {
      setSending(false);
    }
  }

  if (status?.type === 'ok') {
    return (
      <div className="contact-form" role="status">
        <p className="form-status is-ok">{status.text}</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate onFocus={onInteract}>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>
        Your name
        <input name="name" type="text" autoComplete="name" required maxLength={LIMITS.name} onChange={onInteract} />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required maxLength={LIMITS.email} onChange={onInteract} />
      </label>
      <label>
        <span>Website or company <span className="optional">(optional)</span></span>
        <input name="company" type="text" autoComplete="organization" maxLength={LIMITS.company} onChange={onInteract} />
      </label>
      <label>
        What is stuck?
        <textarea
          name="message"
          rows={4}
          required
          maxLength={LIMITS.message}
          placeholder="The app, the site, or the old system. A link helps."
          onChange={onInteract}
        />
      </label>
      {showCaptcha ? (
        <div className="hcaptcha-slot">
          <HCaptcha
            sitekey={HCAPTCHA_SITEKEY}
            reCaptchaCompat={false}
            onVerify={(token: string) => setCaptchaToken(token)}
            onExpire={() => setCaptchaToken('')}
            onError={() => setCaptchaToken('')}
            sentry={false}
            ref={captchaRef}
          />
        </div>
      ) : null}
      <button className="button" type="submit" disabled={sending}>
        {sending ? 'Sending…' : "Tell me what's stuck"}
      </button>
      {status ? (
        <p className={`form-status is-${status.type}`} role="status">
          {status.text}
          {status.type === 'err' ? <> <MailLink subject={subject}>Email me instead</MailLink>.</> : null}
        </p>
      ) : (
        <p className="form-note">
          Or <MailLink subject={subject}>email me</MailLink>.
        </p>
      )}
    </form>
  );
}
