'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { contactEmail, mailtoHref } from '../lib/contact';
import { track } from '../lib/analytics';

export function MailLink({
  subject,
  body,
  className,
  children,
  showAddress = false
}: {
  subject?: string;
  body?: string;
  className?: string;
  children?: ReactNode;
  showAddress?: boolean;
}) {
  const [href, setHref] = useState('#contact');
  const [label, setLabel] = useState(children ?? 'Email me');

  useEffect(() => {
    setHref(mailtoHref(subject, body));
    if (showAddress || !children) setLabel(contactEmail());
  }, [subject, body, children, showAddress]);

  return (
    <a
      className={className}
      href={href}
      onClick={() => track('contact_email_click')}
    >
      {label}
    </a>
  );
}
