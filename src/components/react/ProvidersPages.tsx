import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { Hero } from './ServicesPages';
import { SITE } from '../../lib/data';
import { PROVIDERS, STAFF, type Provider } from '../../lib/providers';
import { ALL_SERVICES } from '../../lib/services';

function Avatar({ p, size = 'lg' }: { p: Provider; size?: 'lg' | 'sm' }) {
  if (p.photo) return <img src={p.photo} alt={p.alt} width={900} height={978} loading="lazy" className="h-full w-full object-cover object-top" />;
  return (
    <div role="img" aria-label={p.alt} className="grid h-full w-full place-items-center bg-gradient-to-br from-navy-800 to-navy-950">
      <span className={`font-serif font-semibold text-gold-300 ${size === 'lg' ? 'text-7xl' : 'text-3xl'}`}>{p.initials}</span>
    </div>
  );
}

/* ---------- /providers ---------- */
export function ProvidersHero() {
  return (
    <Hero id="prov-title" eyebrow="Our Providers" img="/images/about-3.webp" alt="A provider and patient talking together at the practice"
      title={<>Meet the people <span className="gold-text italic">who care for you</span></>}
      lede="Experienced, friendly providers who take time to know you and your family."
      crumbs={[{ label: 'Providers' }]} />
  );
}

export function ProvidersList() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="plist-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-brand">Clinical Team</p></Reveal>
          <Reveal delay={0.08}><h2 id="plist-title" className="text-4xl font-semibold text-navy-900 md:text-5xl">Your <span className="italic text-brand">care providers</span></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 text-lg text-muted">Choose a provider to read their story and see the care they offer.</p></Reveal>
        </div>
        <ul className="mt-14 space-y-10">
          {PROVIDERS.map((p, i) => (
            <li key={p.slug}>
              <Reveal>
                <motion.article whileHover={reduce ? undefined : { y: -5 }} className="grid overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-[0_24px_60px_-34px_rgba(11,31,63,0.55)] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                  <div className={`relative aspect-[4/3] md:aspect-auto md:min-h-[22rem] ${i % 2 ? 'md:order-2' : ''}`}>
                    <Avatar p={p} />
                    {p.badge && <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md border border-gold-500/60 bg-navy-950/90 px-3 py-2 text-[0.72rem] font-semibold uppercase tracking-wider text-white"><Icon name="award" className="h-4 w-4 text-gold-400" />{p.badge}</span>}
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="eyebrow text-brand">{p.role}</p>
                    <h3 className="mt-2 text-3xl font-semibold text-navy-900">{p.name}</h3>
                    <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {p.certs.slice(0, 4).map((c) => <li key={c} className="rounded-md border border-gold-400/60 bg-gold-400/10 px-3 py-1.5 text-[0.8rem] font-semibold text-navy-900">{c}</li>)}
                    </ul>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a href={`/providers/${p.slug}`} className="btn btn-gold">View Profile <Icon name="arrow" className="h-4 w-4" /></a>
                      <a href={SITE.bookHref} className="btn btn-ghost-navy">Book with {p.short.split(" ").slice(-1)[0] === "Katz" ? "Dr. Katz" : p.short.split(" ")[0]}</a>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StaffRow() {
  return (
    <section className="section bg-sand" aria-labelledby="staff-title">
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-brand">Front Office</p></Reveal>
          <Reveal delay={0.08}><h2 id="staff-title" className="text-3xl font-semibold text-navy-900 sm:text-4xl">The team <span className="italic text-brand">behind every visit</span></h2></Reveal>
        </div>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {STAFF.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className="flex h-full gap-5 rounded-2xl border border-navy-900/10 bg-white p-7">
                  <div aria-hidden="true" className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 ring-2 ring-gold-400 ring-offset-2 ring-offset-white"><span className="font-serif text-2xl font-semibold text-gold-300">{m.initials}</span></div>
                  <div>
                    <h3 className="text-xl font-semibold text-navy-900">{m.name}</h3>
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-brand">{m.role}</p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{m.bio}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- /providers/[slug] ---------- */
export function ProviderHero({ p }: { p: Provider }) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="pp-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="-z-10"><Orbs tone="dark" /></div>
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 -z-10 text-white/[0.06]" />
      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75">
            <a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a><Icon name="chevR" className="h-4 w-4 text-gold-400" />
            <a href="/providers" className="inline-flex min-h-9 items-center hover:text-gold-300">Providers</a><Icon name="chevR" className="h-4 w-4 text-gold-400" />
            <span aria-current="page" className="text-gold-300">{p.short}</span>
          </motion.nav>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="eyebrow text-gold-300">{p.role}</motion.p>
          <motion.h1 id="pp-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-[2.3rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">{p.name}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{p.summary}</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book with {p.short} <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </motion.div>
        </div>
        <Reveal x={30} y={0} className="relative mx-auto w-full max-w-sm">
          <motion.div aria-hidden="true" className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-gold-300 via-gold-500 to-transparent opacity-80" animate={reduce ? undefined : { rotate: [0, 1.5, 0, -1.5, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2rem] border border-gold-400/50 bg-navy-800"><Avatar p={p} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 to-transparent p-6 pt-20"><p className="font-serif text-xl">{p.short}</p><p className="text-[0.8rem] uppercase tracking-widest text-gold-300">{p.creds}</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProviderAbout({ p }: { p: Provider }) {
  return (
    <section className="section bg-ivory" aria-labelledby="pa-title">
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal><p className="eyebrow text-brand">About</p></Reveal>
          <Reveal delay={0.08}><h2 id="pa-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">The story <span className="italic text-brand">behind the care</span></h2></Reveal>
          {p.bio.map((t, i) => <Reveal key={i} delay={0.14 + i * 0.06}><p className="mt-5 text-lg leading-relaxed text-muted">{t}</p></Reveal>)}
          <Reveal delay={0.3}><p className="mt-5 text-lg leading-relaxed text-muted">{p.approach}</p></Reveal>
          <Reveal delay={0.36}>
            <dl className="mt-9 grid grid-cols-1 gap-5 border-t border-navy-900/10 pt-7 sm:grid-cols-3">
              {p.facts.map((f) => (<div key={f.l}><dd className="font-serif text-3xl font-semibold text-brand">{f.v}</dd><dt className="mt-1 text-[0.85rem] leading-snug text-muted">{f.l}</dt></div>))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="h-full">
          <div className="h-full rounded-2xl border border-gold-400/50 bg-white p-8 shadow-[0_20px_50px_-34px_rgba(11,31,63,0.5)]">
            <h3 className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-navy-900/70">Credentials</h3>
            <ul className="mt-5 space-y-3">
              {p.certs.map((c) => (<li key={c} className="flex items-start gap-3 text-[1rem] font-semibold text-navy-900"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold-400/20"><Icon name="check" className="h-3.5 w-3.5 text-gold-600" /></span>{c}</li>))}
            </ul>
            {p.testimonial && (
              <figure className="mt-8 border-t border-navy-900/10 pt-6">
                <Icon name="quote" className="h-6 w-6 text-gold-500" />
                <blockquote className="mt-2 text-[0.95rem] italic leading-relaxed text-navy-900/85">{p.testimonial.text}</blockquote>
                <figcaption className="mt-2 text-sm font-semibold text-brand">{p.testimonial.name}</figcaption>
              </figure>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProviderCare({ p }: { p: Provider }) {
  const reduce = useReducedMotion();
  const items = p.focus.map((s) => ALL_SERVICES.find((x) => x.slug === s)).filter(Boolean) as typeof ALL_SERVICES;
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="pc-title">
      <Orbs tone="dark" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">Areas of Care</p></Reveal>
          <Reveal delay={0.08}><h2 id="pc-title" className="mt-3 text-3xl font-semibold sm:text-4xl">Care with <span className="gold-text italic">{p.short}</span></h2></Reveal>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, n) => (
            <li key={s.slug}>
              <Reveal delay={n * 0.07} className="h-full">
                <motion.a href={`/services/${s.slug}`} whileHover={reduce ? undefined : { y: -6 }} className="group flex h-full flex-col rounded-2xl border border-gold-400/40 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10">
                  <h3 className="font-serif text-xl">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-white/75">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProviderFaq({ p }: { p: Provider }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section bg-sand" aria-labelledby="pf-title">
      <div className="container-x relative mx-auto max-w-3xl">
        <Reveal><h2 id="pf-title" className="text-center text-3xl font-semibold text-navy-900 sm:text-4xl">Good to <span className="italic text-brand">know</span></h2></Reveal>
        <ul className="mt-10 space-y-3">
          {p.faqs.map((f, i) => (
            <li key={f.q} className="overflow-hidden rounded-xl border border-navy-900/10 bg-white">
              <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-14 w-full items-center justify-between gap-4 px-6 py-4 text-left text-[1.02rem] font-semibold text-navy-900">
                {f.q}<Icon name="chevR" className={`h-5 w-5 shrink-0 text-gold-600 transition-transform ${open === i ? 'rotate-90' : ''}`} />
              </button></h3>
              <AnimatePresence initial={false}>
                {open === i && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p></motion.div>)}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OtherProviders({ current }: { current: string }) {
  const list = PROVIDERS.filter((p) => p.slug !== current);
  return (
    <section className="section bg-ivory" aria-labelledby="op-title">
      <div className="container-x relative mx-auto max-w-3xl text-center">
        <Reveal><h2 id="op-title" className="text-3xl font-semibold text-navy-900 sm:text-4xl">Meet our <span className="italic text-brand">other providers</span></h2></Reveal>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {list.map((p) => <a key={p.slug} href={`/providers/${p.slug}`} className="btn btn-ghost-navy">{p.short} <Icon name="arrow" className="h-4 w-4" /></a>)}
          <a href="/providers" className="btn btn-gold">All Providers</a>
        </div>
      </div>
    </section>
  );
}
