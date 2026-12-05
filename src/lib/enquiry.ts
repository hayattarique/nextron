import { siteConfig } from '@/lib/config';

export interface Enquiry {
  name: string;
  /** Only asked for when a form service sends the message. */
  email?: string;
  company: string;
  /** One of the English subject values in the content files: this is what reaches Nextron. */
  subject: string;
  message: string;
  /** The language of the page it was sent from, when it isn't English, so the reply can match it. */
  language?: string;
}

const site = new URL(siteConfig.url).host;

/** Trims each field and tidies the message: no trailing spaces, and never more than one empty line in a row. */
function tidy(enquiry: Enquiry): Enquiry {
  const clean = (value?: string) => (value ?? '').replace(/\s+/g, ' ').trim();
  return {
    name: clean(enquiry.name),
    email: clean(enquiry.email) || undefined,
    company: clean(enquiry.company),
    subject: clean(enquiry.subject),
    language: clean(enquiry.language) || undefined,
    message: (enquiry.message ?? '')
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t]+$/gm, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim(),
  };
}

/** Who is writing, one line each. */
function sender({ name, company, email, language }: Enquiry): [string, string][] {
  return [
    ['Name', name],
    ['Company', company],
    ...(email ? [['Email', email] as [string, string]] : []),
    ...(language ? [['Language', language] as [string, string]] : []),
  ];
}

/** A mailto link that opens the visitor's email app with the enquiry filled in. */
export function enquiryMailto(to: string, raw: Enquiry): string {
  const enquiry = tidy(raw);
  const subject = `${enquiry.subject}: ${enquiry.company}`;
  const body = [
    `New enquiry from ${site}`,
    '',
    ...sender(enquiry).map(([label, value]) => `${label}: ${value}`),
    '',
    'Project details:',
    enquiry.message,
  ].join('\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * A WhatsApp link with the same enquiry filled in. Works on phones with no email app set up.
 * WhatsApp shows *text* in bold and _text_ in italics.
 */
export function enquiryWhatsapp(whatsappUrl: string, raw: Enquiry): string {
  const enquiry = tidy(raw);
  const text = [
    `*New enquiry: ${enquiry.subject}*`,
    `_Sent from ${site}_`,
    '',
    ...sender(enquiry).map(([label, value]) => `*${label}:* ${value}`),
    '',
    '*Project details:*',
    enquiry.message,
  ].join('\n');
  return `${whatsappUrl}?text=${encodeURIComponent(text)}`;
}
