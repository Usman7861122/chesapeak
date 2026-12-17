import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';
import { submitForm } from '../../lib/submit';

const field = 'w-full rounded-md border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 transition focus:border-gold-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-gold-400/60';

export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [note, setNote] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNote('');
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await submitForm('contact-home', data);
    if (r === 'sent') { setState('sent'); return; }
    setState('idle');
    setNote(r === 'unavailable'
      ? `Online requests are not switched on yet. Please call us at ${SITE.phone} and we will gladly help.`
      : `Sorry, we could not send your message. Please try again or call us at ${SITE.phone}.`);
  }

  return (
    <section id="contact" className="section bg-navy-900 text-white" aria-labelledby="contact-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.05]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal><p className="eyebrow text-gold-300">Get In Touch</p></Reveal>
          <Reveal delay={0.08}><h2 id="contact-title" className="text-4xl font-semibold leading-tight md:text-5xl">Ready to Book Your <span className="gold-text italic">Visit?</span></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 max-w-lg text-lg text-white/85">Call our friendly front desk or send us a message and we will get back to you. New patients are always welcome.</p></Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-9 space-y-6">
              <li className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-400/60 text-gold-400"><Icon name="phone" /></span>
                <div><p className="text-[0.75rem] uppercase tracking-[0.2em] text-white/65">Call us</p><a href={SITE.phoneHref} className="font-serif text-2xl font-semibold hover:text-gold-300">{SITE.phone}</a></div>
              </li>
              {SITE.locations.map((l) => (
                <li key={l.id} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-400/60 text-gold-400"><Icon name="pin" /></span>
                  <div><p className="text-[0.75rem] uppercase tracking-[0.2em] text-white/65">{l.name}</p><p className="text-lg">{l.street}, {l.city}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={36}>
          <div className="rounded-3xl border border-gold-400/40 bg-navy-950/60 p-7 shadow-2xl backdrop-blur-md sm:p-10">
            {state === 'sent' ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center" role="status">
                <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-gold-400 text-navy-950"><Icon name="check" className="h-8 w-8" /></span>
                <h3 className="text-2xl font-semibold">Thank you!</h3>
                <p className="mt-2 text-white/80">We received your message and will be in touch soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
                <div className="sm:col-span-2"><h3 className="text-2xl font-semibold">Request an Appointment</h3></div>
                {note && <p role="alert" className="sm:col-span-2 rounded-md border border-gold-400/60 bg-gold-400/10 px-4 py-3 text-[0.95rem] text-white">{note}</p>}
                <label className="block"><span className="mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-white/80">Full name</span>
                  <input required name="name" autoComplete="name" className={field} placeholder="Jane Doe" /></label>
                <label className="block"><span className="mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-white/80">Phone</span>
                  <input required type="tel" name="phone" autoComplete="tel" className={field} placeholder="410-555-0123" /></label>
                <label className="block sm:col-span-2"><span className="mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-white/80">Email</span>
                  <input type="email" name="email" autoComplete="email" className={field} placeholder="you@example.com" /></label>
                <label className="block sm:col-span-2"><span className="mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-white/80">Preferred office</span>
                  <select name="office" className={`${field} [&>option]:text-navy-900`} defaultValue="Either office">
                    <option>Either office</option>
                    {SITE.locations.map((l) => <option key={l.id}>{l.name}</option>)}
                  </select></label>
                <label className="block sm:col-span-2"><span className="mb-1.5 block text-[0.8rem] font-semibold uppercase tracking-wider text-white/80">How can we help?</span>
                  <textarea name="message" rows={4} className={field} placeholder="Tell us a little about your visit" /></label>
                <button type="submit" disabled={state === 'sending'} className="btn btn-gold sm:col-span-2 disabled:opacity-70">
                  {state === 'sending' ? 'Sending…' : 'Send Message'} <Icon name="arrow" className="h-4 w-4" />
                </button>
                <p className="text-[0.78rem] text-white/60 sm:col-span-2">Please do not include sensitive medical details in this form. For urgent needs, call us.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
