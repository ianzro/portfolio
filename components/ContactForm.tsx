'use client';

import { FormEvent, useState } from 'react';
import { contactEmail } from '../app/services/content';

export function ContactForm({ subject = 'Software review' }: { subject?: string }) {
  const [note, setNote] = useState('');

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const stuck = String(data.get('stuck') || '').trim();
    const body = [
      'Hi Ian,',
      '',
      name ? `My name is ${name}.` : '',
      email ? `You can reply to ${email}.` : '',
      '',
      stuck || 'I want a review of some software.',
      ''
    ].filter((line, index, lines) => line !== '' || lines[index - 1] !== '').join('\n');
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote('This opens your email app. Nothing is sent until you send it.');
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        Your name
        <input name="name" type="text" autoComplete="name" />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" />
      </label>
      <label>
        What is stuck?
        <textarea name="stuck" rows={4} required placeholder="The app, the site, or the old system. A link helps." />
      </label>
      <button className="button" type="submit">Email me about a review</button>
      <p className="form-note">{note || `Or write to ${contactEmail}.`}</p>
    </form>
  );
}
