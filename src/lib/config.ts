export const siteConfig = {
  name: 'Nextron Electrical & Instrumentation',
  description: 'Leading provider of electrical and instrumentation services for oil & gas, petrochemical, and industrial facilities.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://nextronei.com',
  contact: {
    email:     process.env.NEXT_PUBLIC_CONTACT_EMAIL     ?? 'info@nextronei.com',
    careers:   process.env.NEXT_PUBLIC_CAREERS_EMAIL     ?? 'career@nextronei.com',
    phone:     process.env.NEXT_PUBLIC_CONTACT_PHONE     ?? '+966-50-335-0038',
    phone2:    process.env.NEXT_PUBLIC_CONTACT_PHONE_2   ?? '+966-56-467-9821',
    emergency: process.env.NEXT_PUBLIC_EMERGENCY_PHONE   ?? '+966-50-335-0038',
    whatsapp:  process.env.NEXT_PUBLIC_WHATSAPP_PHONE    ?? '+966-50-335-0038',
    address: [
      'Ibn Nasr Street, Near Jarir Bookstore,',
      '7646, Al Hawra District, Yanbu,',
      'Kingdom of Saudi Arabia',
    ],
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? '',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? '',
  },
} as const;

/** Ties every page's search data to the same business. */
export const businessId = `${siteConfig.url}/#business`;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, '')}`;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.contact.address.join(' '),
)}`;
