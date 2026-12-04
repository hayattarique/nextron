'use client';

import { useState } from 'react';
import { CircleCheck, Mail, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { siteConfig, whatsappHref } from '@/lib/config';
import { enquiryMailto, enquiryWhatsapp, type Enquiry } from '@/lib/enquiry';
import { validateEmail } from '@/lib/utils';

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const hasWhatsapp = Boolean(siteConfig.contact.whatsapp);

const subjects = [
  'New project',
  'Electrical services',
  'Instrumentation services',
  'Commissioning and startup',
  'Maintenance support',
  'Emergency service',
  'Other',
];

type Status = 'idle' | 'sending' | 'sent' | 'drafted';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as unknown as Enquiry;
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (!data.subject) return setError('Choose a subject.');
    if (!validateEmail(data.email)) return setError('Enter a valid email address, such as name@company.com.');
    if (data.message.trim().length < 10) return setError('Add a little more detail about your project.');
    setError('');

    if (!endpoint) {
      // No form service is configured, so hand the message to the visitor's own WhatsApp or email app.
      if (hasWhatsapp && button?.value !== 'email') {
        window.open(enquiryWhatsapp(whatsappHref, data), '_blank', 'noopener');
      } else {
        window.location.assign(enquiryMailto(siteConfig.contact.email, data));
      }
      setStatus('drafted');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      setStatus('sent');
    } catch {
      setStatus('idle');
      setError(`Your message wasn't sent. Try again, or call ${siteConfig.contact.phone}.`);
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex min-h-96 flex-col items-center justify-center text-center">
        <CircleCheck className="size-20 animate-in text-primary duration-500 zoom-in-50 fade-in" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">Thank you. A member of our team will contact you shortly.</p>
        <Button variant="outline" size="lg" className="mt-6" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Full name" autoComplete="name" required />
      <Field id="email" label="Email" type="email" autoComplete="email" required />
      <Field id="company" label="Company" autoComplete="organization" required />
      <Field id="phone" label="Phone (optional)" type="tel" autoComplete="tel" />

      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="subject">Subject</Label>
        <Select name="subject">
          <SelectTrigger id="subject" className="h-12! w-full text-base">
            <SelectValue placeholder="Choose a subject" />
          </SelectTrigger>
          <SelectContent position="popper" className="dark">
            {subjects.map((subject) => (
              <SelectItem key={subject} value={subject} className="py-2.5 text-base">
                {subject}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Project details</Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Scope, site location and timeline"
          className="min-h-36 text-base!"
        />
      </div>

      <div className="sm:col-span-2">
        <p role="alert" className="text-destructive empty:hidden">
          {error}
        </p>
        {status === 'drafted' && (
          <p role="status" className="mb-4 rounded-md bg-muted p-4">
            Your message is written. Press send in the app that opened to finish. If nothing opened, write to{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-brand underline underline-offset-4">
              {siteConfig.contact.email}
            </a>
            .
          </p>
        )}
        {endpoint ? (
          <Button type="submit" size="xl" className="mt-2 w-full sm:w-auto" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <Send />
          </Button>
        ) : (
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            {hasWhatsapp && (
              <Button type="submit" size="xl">
                <MessageCircle /> Send on WhatsApp
              </Button>
            )}
            <Button type="submit" size="xl" value="email" variant={hasWhatsapp ? 'outline' : 'default'}>
              <Mail /> Send by email
            </Button>
          </div>
        )}
      </div>
    </form>
  );
}

function Field({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<'input'>) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} className="h-12 text-base!" {...props} />
    </div>
  );
}
