import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, Linkedin, Mail, Send, ShieldCheck } from 'lucide-react';

interface ContactSectionProps {
  service: string;
  onServiceChange: (service: string) => void;
}

const agencyEmail = 'omniafore@gmail.com';
const linkedinUrl = 'https://www.linkedin.com/in/aryanrai135/';
const inquiryUrl = 'https://script.google.com/macros/s/AKfycbw60ruG1PyPjLdhrV2Eec1TqFHPaV-13LUkYqZ9E2LAtQLpb910YmpQMRKveWvvjcrXkg/exec';
const emptyFields = { name: '', email: '', timeline: '', message: '' };
const deliveryOptions = ['Send Email', 'Submit Inquiry'] as const;
type Delivery = typeof deliveryOptions[number];
type Status = 'editing' | 'sending' | 'error' | 'received' | 'email-prepared';

export const ContactSection: React.FC<ContactSectionProps> = ({ service, onServiceChange }) => {
  const [delivery, setDelivery] = useState<Delivery>('Submit Inquiry');
  const [fields, setFields] = useState(emptyFields);
  const [status, setStatus] = useState<Status>('editing');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const pending = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const emailLink = useRef<HTMLAnchorElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(copyTimer.current), []);
  useEffect(() => {
    if (status === 'received' || status === 'email-prepared') confirmation.current?.focus();
  }, [status]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(agencyEmail);
      clearTimeout(copyTimer.current);
      setCopiedEmail(true);
      copyTimer.current = setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Leave the address selected for manual copying when clipboard access is unavailable.
      if (emailLink.current) window.getSelection()?.selectAllChildren(emailLink.current);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.currentTarget;
    setFields(previous => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;

    const { name, email, timeline, message } = fields;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (delivery === 'Send Email' || submitter?.getAttribute('value') === 'Send Email') {
      const subject = encodeURIComponent(`Project Inquiry: ${service} — ${name}`);
      const timelineLine = timeline.trim() ? `\nTimeline: ${timeline}` : '';
      const body = encodeURIComponent(
        `Hello OMNIAFORE Team,\n\nMy name is ${name} (${email}).\n\nI am interested in: ${service}${timelineLine}\n\nProject Scope & Objectives:\n${message}\n\nLooking forward to connecting.`
      );
      window.location.href = `mailto:${agencyEmail}?subject=${subject}&body=${body}`;
      setDelivery('Send Email');
      setStatus('email-prepared');
      return;
    }

    pending.current = true;
    setStatus('sending');
    try {
      await fetch(inquiryUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ name, email, service, timeline, message, source: 'website' }),
      });
      setStatus('received');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  };

  const returnToForm = () => {
    if (status === 'received') {
      setFields(emptyFields);
      onServiceChange('Website Development');
      setDelivery('Submit Inquiry');
    }
    setStatus('editing');
    requestAnimationFrame(() => nameInput.current?.focus());
  };

  return (
    <section id="contact" className="portfolio-section section-space">
      <div className="shell contact-layout">
        <div className="contact-heading">
          <div className="eyebrow">// 04 DIRECT TRANSMISSION</div>
          <h2 className="section-title">Have an Idea? Let's Build Something Together.</h2>
          <p className="section-intro">
            Whether you need a cutting-edge web application, custom software architecture,
            or autonomous business AI agents, our engineers and designers are ready to deploy.
          </p>
        </div>

        <div className="contact-form">
          <div className="card">
            {status === 'received' || status === 'email-prepared' ? (
              <div className="space-y-5 py-8">
                <h3 ref={confirmation} tabIndex={-1} className="font-display text-2xl font-bold">
                  {status === 'received' ? 'Thank you — your inquiry has been received.' : 'Inquiry Prepared!'}
                </h3>
                {status === 'email-prepared' && (
                  <p className="body-copy">
                    Your transmission has been configured. Your email client was triggered to send directly to{' '}
                    <span className="text-section">{agencyEmail}</span>.
                  </p>
                )}
                <button type="button" onClick={returnToForm} className="button-secondary">
                  {status === 'received' ? 'Send another inquiry' : 'Submit Another Brief'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={status === 'sending'}>
                <div className="flex flex-wrap justify-between gap-2 border-b border-surface-border pb-4 font-mono text-[11px] text-primary-muted">
                  <span>client-brief-intake.sh</span>
                  <span>ENCRYPTED // TLS 1.3</span>
                </div>
                <fieldset disabled={status === 'sending'} className="min-w-0">
                  <fieldset className="delivery-options" aria-label="Contact method">
                    {deliveryOptions.map(option => (
                      <label key={option}>
                        <input className="sr-only" type="radio" name="delivery" value={option}
                          checked={delivery === option}
                          onChange={() => { setDelivery(option); setStatus('editing'); }} />
                        <span>{option}</span>
                      </label>
                    ))}
                  </fieldset>

                  <div className="brief-fields">
                    <div>
                      <label htmlFor="brief-name">Name *</label>
                      <input ref={nameInput} id="brief-name" name="name" type="text" autoComplete="name" required
                        placeholder="e.g. Aryan Rai" value={fields.name} onChange={handleInputChange} />
                    </div>
                    <div>
                      <label htmlFor="brief-email">Email *</label>
                      <input id="brief-email" name="email" type="email" autoComplete="email" required
                        placeholder="e.g. aryan@yourcompany.com" value={fields.email} onChange={handleInputChange} />
                    </div>
                    <div>
                      <label htmlFor="brief-service">Service</label>
                      <select id="brief-service" name="service" value={service} onChange={event => onServiceChange(event.currentTarget.value)}>
                        <option value="Website Development">01 — Website Development</option>
                        <option value="Video Editing & Animation">02 — Video Editing & Animation</option>
                        <option value="Graphic Design & Image Editing">03 — Graphic Design & Image Editing</option>
                        <option value="Custom Software & Digital Platforms">04 — Custom Software & Platforms</option>
                        <option value="AI & Business Automation">05 — AI & Business Automation</option>
                        <option value="Full Digital Suite & Consulting">06 — Full Digital Suite & Consulting</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="brief-timeline">Timeline (optional)</label>
                      <input id="brief-timeline" name="timeline" type="text" placeholder="e.g. Within 1 month"
                        value={fields.timeline} onChange={handleInputChange} />
                    </div>
                    <div className="col-span-full">
                      <label htmlFor="brief-message">Message *</label>
                      <textarea id="brief-message" name="message" rows={4} required
                        placeholder="Briefly describe what you are looking to build, desired scope, target audience, and timeline..."
                        value={fields.message} onChange={handleInputChange} />
                    </div>
                  </div>

                  <button type="submit" className="button-primary mt-6 disabled:opacity-60" disabled={status === 'sending'}>
                    <Send className="h-4 w-4" />
                    {delivery === 'Send Email' ? 'Send Email' : 'Transmit Project Inquiry'}
                  </button>
                  {delivery === 'Send Email' && (
                    <p className="mt-3 text-sm text-primary-muted">* Submitting initializes a direct dispatch to {agencyEmail}</p>
                  )}
                  {status === 'error' && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <p role="alert">Your inquiry could not be submitted.</p>
                      <button type="submit" value="Send Email" className="button-secondary">Send Email</button>
                    </div>
                  )}
                </fieldset>
              </form>
            )}
          </div>

          <p className="mt-4 max-w-prose text-sm text-primary-muted">
            Your details are used only to reply to your inquiry. They are not shared with anyone or used for marketing.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
            <a ref={emailLink} href={`mailto:${agencyEmail}?subject=Project%20Inquiry%20-%20OMNIAFORE`}
              className="inline-flex min-h-11 items-center gap-2 text-primary-muted hover:text-section">
              <Mail className="h-4 w-4" />{agencyEmail}
            </a>
            <button type="button" onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-1.5 text-primary-muted hover:text-section">
              {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span aria-live="polite">{copiedEmail ? 'Copied!' : 'Copy Address'}</span>
            </button>
          </div>
        </div>

        <div className="contact-links space-y-5 border-t border-surface-border pt-6">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-section">Professional Network</div>
            <h3 className="flex items-center gap-2 font-display text-xl font-bold">
              <Linkedin className="h-5 w-5 shrink-0 text-section" />Aryan Rai on LinkedIn
            </h3>
            <div className="mt-2 break-all font-mono text-[11px] text-primary-muted">
              URL: <span>linkedin.com/in/aryanrai135</span>
            </div>
          </div>
          <p className="body-copy">
            Connect directly on LinkedIn for partnership inquiries, technical consulting, and updates on AI automation workflows.
          </p>
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="button-secondary text-sm">
            Connect on LinkedIn <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <div className="space-y-2 border-t border-surface-border pt-5 text-sm text-primary-muted">
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-section" />Response Time: &lt; 24 business hours</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-section" />Strict Non-Disclosure Agreements Honored</div>
          </div>
        </div>
      </div>
    </section>
  );
};
