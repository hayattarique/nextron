export interface Enquiry {
  name: string;
  /** Only asked for when a form service sends the message. */
  email?: string;
  company: string;
  subject: string;
  message: string;
}

function details({ name, email, company, message }: Enquiry): string[] {
  return [
    message,
    '',
    `Name: ${name}`,
    `Company: ${company}`,
    ...(email ? [`Email: ${email}`] : []),
  ];
}

/** A mailto link that opens the visitor's email app with the enquiry filled in. */
export function enquiryMailto(to: string, enquiry: Enquiry): string {
  const subject = `${enquiry.subject}: ${enquiry.company}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details(enquiry).join('\r\n'))}`;
}

/** A WhatsApp link with the same enquiry filled in. Works on phones with no email app set up. */
export function enquiryWhatsapp(whatsappUrl: string, enquiry: Enquiry): string {
  return `${whatsappUrl}?text=${encodeURIComponent([`${enquiry.subject}`, '', ...details(enquiry)].join('\n'))}`;
}
