import { useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { Hero } from './ServicesPages';
import { SITE } from '../../lib/data';
import { submitForm } from '../../lib/submit';

const field = 'w-full rounded-md border border-navy-900/20 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/40 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/60';
const label = 'mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-navy-900/80';

function Offices() {
  return (
    <ul className="space-y-6">
      <li className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/60 text-gold-600"><Icon name="phone" /></span><div><p className="text-[0.75rem] uppercase tracking-[0.2em] text-muted">Call us</p><a href={SITE.phoneHref} className="font-serif text-2xl font-semibold text-navy-900 hover:text-brand">{SITE.phone}</a></div></li>
      {SITE.locations.map((l) => (
        <li key={l.id} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-500/60 text-gold-600"><Icon name="pin" /></span>
          <div><p className="text-[0.75rem] uppercase tracking-[0.2em] text-muted">{l.name}</p><p className="text-lg text-navy-900">{l.street}, {l.city}</p>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.street + ', ' + l.city)}`} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand hover:underline">Get directions <Icon name="arrow" className="h-4 w-4" /></a></div></li>
      ))}
    </ul>
  );
}

function FormShell({ kind, title, children, button }: { kind: string; title: string; children: ReactNode; button: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'unavailable' | 'error'>('idle');
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState(await submitForm(kind, data));
  }
  if (state === 'sent' || state === 'unavailable') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} role="status" className="rounded-3xl border border-gold-400/50 bg-white p-10 text-center shadow-xl">
        <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-gold-400 text-navy-950"><Icon name="check" className="h-8 w-8" /></span>
        <h2 className="text-2xl font-semibold text-navy-900">{state === 'sent' ? 'Thank you!' : 'Almost done'}</h2>
        <p className="mt-2 text-muted">{state === 'sent' ? 'We received your request and will be in touch soon.' : 'Online requests are not switched on yet. Please call us at the number below and we will be glad to help.'}</p>
        {state === 'unavailable' && <a href={SITE.phoneHref} className="btn btn-gold mt-6"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>}
      </motion.div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-3xl border border-navy-900/10 bg-white p-7 shadow-[0_24px_60px_-34px_rgba(11,31,63,0.55)] sm:grid-cols-2 sm:p-10">
      <h2 className="text-2xl font-semibold text-navy-900 sm:col-span-2">{title}</h2>
      {children}
      <button type="submit" disabled={state === 'sending'} className="btn btn-gold sm:col-span-2 disabled:opacity-70">{state === 'sending' ? 'Sending\u2026' : button} <Icon name="arrow" className="h-4 w-4" /></button>
      {state === 'error' && <p role="alert" className="text-sm font-semibold text-red-700 sm:col-span-2">Something went wrong. Please try again or call {SITE.phone}.</p>}
      <p className="text-[0.78rem] text-muted sm:col-span-2">Please do not include sensitive medical details. For urgent needs call us, and in an emergency call 911. See our <a href="/privacy" className="font-semibold text-brand underline">Privacy Policy</a>.</p>
    </form>
  );
}

const F = ({ name, text, type = 'text', req, ph, auto, span }: { name: string; text: string; type?: string; req?: boolean; ph?: string; auto?: string; span?: boolean }) => (
  <label className={`block ${span ? 'sm:col-span-2' : ''}`}><span className={label}>{text}{req ? '' : ' (optional)'}</span><input required={req} type={type} name={name} autoComplete={auto} placeholder={ph} className={field} /></label>
);

export function AppointmentHero() {
  return <Hero id="appt-title" eyebrow="Appointments" img="/images/about-1.webp" alt="A friendly staff member smiling with an older patient" title={<>Request your <span className="gold-text italic">appointment</span></>} lede="Booking is easy. Tell us a little about you and our team will find a time that fits your schedule, for first visits and follow-ups." crumbs={[{ label: 'Appointment' }]} />;
}

export function AppointmentForm() {
  return (
    <section className="section bg-ivory" aria-label="Appointment request">
      <Orbs tone="light" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal y={30}>
          <FormShell kind="appointment" title="Request an Appointment" button="Request Appointment">
            <F name="name" text="Full name" req auto="name" ph="Jane Doe" />
            <F name="phone" text="Phone" type="tel" req auto="tel" ph="410-555-0123" />
            <F name="email" text="Email" type="email" req auto="email" ph="you@example.com" span />
            <label className="block sm:col-span-2"><span className={label}>Insurance details</span><input name="insurance" placeholder="Insurance company and member ID, or Medicare / Medicaid" className={field} /></label>
            <label className="block sm:col-span-2"><span className={label}>Preferred office</span><select name="office" defaultValue="Either office" className={field}><option>Either office</option>{SITE.locations.map((l) => <option key={l.id}>{l.name}</option>)}</select></label>
          </FormShell>
        </Reveal>
        <Reveal delay={0.1} y={30}>
          <div className="space-y-8">
            <div><p className="eyebrow text-brand">Prefer to call?</p><h2 className="mt-2 text-3xl font-semibold text-navy-900">We are happy to help</h2><p className="mt-3 text-muted">New patients are always welcome. We accept Medicare, Medicaid and most major insurance plans.</p></div>
            <Offices />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactHero() {
  return <Hero id="contact-page-title" eyebrow="Contact Us" img="/images/about-3.webp" alt="A provider and patient talking together" title={<>We would love to <span className="gold-text italic">hear from you</span></>} lede="Call, visit or send us a message. Our friendly team will get back to you." crumbs={[{ label: 'Contact' }]} />;
}

export function ContactForm() {
  return (
    <section className="section bg-ivory" aria-label="Contact us">
      <Orbs tone="light" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal y={30}><div className="space-y-8"><div><p className="eyebrow text-brand">Our Offices</p><h2 className="mt-2 text-3xl font-semibold text-navy-900">Two convenient locations</h2><p className="mt-3 text-muted">Serving Cecil, Kent and Queen Anne&rsquo;s Counties.</p></div><Offices /></div></Reveal>
        <Reveal delay={0.1} y={30}>
          <FormShell kind="contact" title="Send Us a Message" button="Send Message">
            <F name="name" text="Full name" req auto="name" ph="Jane Doe" />
            <F name="phone" text="Phone" type="tel" auto="tel" ph="410-555-0123" />
            <F name="email" text="Email" type="email" req auto="email" ph="you@example.com" span />
            <label className="block sm:col-span-2"><span className={label}>Message</span><textarea required name="message" rows={5} placeholder="How can we help?" className={field} /></label>
          </FormShell>
        </Reveal>
      </div>
      <div className="container-x mt-14 grid gap-6 md:grid-cols-2">
        {SITE.locations.map((l) => (
          <iframe key={l.id} title={`Map of our ${l.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full rounded-2xl border border-navy-900/10" src={`https://www.google.com/maps?q=${encodeURIComponent(l.street + ', ' + l.city)}&output=embed`} />
        ))}
      </div>
    </section>
  );
}
