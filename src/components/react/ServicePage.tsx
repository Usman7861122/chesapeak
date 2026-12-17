import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';
import { ALL_SERVICES, serviceImg } from '../../lib/services';
import type { ServiceContent } from '../../lib/serviceContent';

type P = { c: ServiceContent };

/* ---------- Hero ---------- */
export function ServiceHero({ c }: P) {
  const reduce = useReducedMotion();
  const ph = c.photos[0];
  return (
    <section aria-labelledby="svc-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <motion.img
        src={ph.src} alt={ph.alt} width={2000} height={1333} fetchPriority="high"
        className={`absolute inset-0 -z-20 h-full w-full object-cover ${ph.pos}`}
        initial={{ scale: 1.02 }}
        animate={reduce ? undefined : { scale: [1.02, 1.12] }}
        transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/65 to-navy-900/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
      <div className="-z-10"><Orbs tone="dark" /></div>
      <div className="container-x py-20 md:py-28 lg:py-32">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75">
          <a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a>
          <Icon name="chevR" className="h-4 w-4 text-gold-400" />
          <a href="/#services" className="inline-flex min-h-9 items-center hover:text-gold-300">Services</a>
          <Icon name="chevR" className="h-4 w-4 text-gold-400" />
          {c.crumb ? (
            <>
              <a href={`/services/${c.slug}`} className="inline-flex min-h-9 items-center hover:text-gold-300">{c.title}</a>
              <Icon name="chevR" className="h-4 w-4 text-gold-400" />
              <span aria-current="page" className="text-gold-300">{c.crumb.label}</span>
            </>
          ) : (
            <span aria-current="page" className="text-gold-300">{c.title}</span>
          )}
        </motion.nav>
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="eyebrow text-gold-300">Our Services</motion.p>
          <motion.h1 id="svc-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-[2.3rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.8rem]">
            {c.title} in <span className="gold-text italic">{c.place}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{c.lede}</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </motion.div>
        </div>
      </div>
      <div className="border-t border-white/15 bg-navy-950/40 backdrop-blur-sm">
        <p className="container-x flex items-start gap-3 py-4 text-[0.95rem] leading-relaxed text-white/80">
          <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <span>{c.welcome}</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Overview ---------- */
export function ServiceOverview({ c }: P) {
  const reduce = useReducedMotion();
  const ph = c.photos[1];
  return (
    <section className="section bg-ivory" aria-labelledby="ov-title">
      <Orbs tone="light" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><p className="eyebrow">Overview</p></Reveal>
          <Reveal delay={0.08}><h2 id="ov-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">{c.overview.title}</h2></Reveal>
          {c.overview.text.map((t, n) => (
            <Reveal key={n} delay={0.14 + n * 0.06}><p className="mt-5 text-lg leading-relaxed text-ink/80">{t}</p></Reveal>
          ))}
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {c.overview.points.map((p, n) => (
              <li key={p}>
                <Reveal delay={0.1 + n * 0.06}>
                  <div className="flex items-start gap-3 rounded-xl border border-navy-900/10 bg-white px-4 py-3 transition-colors hover:border-gold-400">
                    <img src="/images/logo-icon.webp" alt="" width={80} height={82} loading="lazy" className="mt-0.5 h-5 w-auto shrink-0" />
                    <span className="font-medium text-navy-900">{p}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-navy"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </Reveal>
        </div>
        <Reveal x={30} y={0} className="relative">
          <motion.div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-500/60 to-transparent" animate={reduce ? undefined : { rotate: [0, 1.2, 0, -1.2, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-gold-400/50 bg-white">
            <img src={ph.src} alt={ph.alt} width={2000} height={1292} loading="lazy" className={`aspect-[5/4] w-full object-cover ${ph.pos}`} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Who it is for ---------- */
function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="border-b border-white/20 pb-3 font-serif text-xl font-semibold text-gold-300">{title}</h3>
      <ul className="mt-4 grid gap-1">
        {items.map((i) => (
          <li key={i} className="group flex min-h-10 items-center gap-3 text-white/90 transition-transform hover:translate-x-1">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400 transition-transform duration-300 group-hover:scale-150" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
export function ServiceFit({ c }: P) {
  const ph = c.photos[2];
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="fit-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.06]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal x={-30} y={0} className="relative">
          <div className="overflow-hidden rounded-[1.6rem] border border-gold-400/50">
            <img src={ph.src} alt={ph.alt} width={2000} height={1345} loading="lazy" className={`aspect-[5/4] w-full object-cover ${ph.pos}`} />
          </div>
        </Reveal>
        <div>
          <Reveal><p className="eyebrow text-gold-300">Is It Right for You?</p></Reveal>
          <Reveal delay={0.08}><h2 id="fit-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">{c.fit.title}</h2></Reveal>
          <Reveal delay={0.14}><p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{c.fit.text}</p></Reveal>
          <Reveal delay={0.2} className="mt-8 grid gap-8 sm:grid-cols-2">
            <List title={c.fit.titles?.[0] ?? 'Common reasons to visit'} items={c.fit.reasons} />
            <List title={c.fit.titles?.[1] ?? 'Conditions we manage'} items={c.fit.care} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Local SEO ---------- */
export function ServiceLocal({ c }: P) {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-sand" aria-labelledby="local-title">
      <div className="container-x relative text-center">
        <Reveal><p className="eyebrow">Close to Home</p></Reveal>
        <Reveal delay={0.08}><h2 id="local-title" className="mx-auto mt-3 max-w-3xl text-3xl font-semibold text-navy-900 sm:text-4xl">{c.local.title}</h2></Reveal>
        <Reveal delay={0.14}><p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/80">{c.local.text}</p></Reveal>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5">
          {c.local.areas.map((a, n) => (
            <li key={a}>
              <Reveal delay={0.05 * n}>
                <motion.span whileHover={reduce ? undefined : { y: -3 }} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-navy-900/15 bg-white px-4 text-sm font-semibold text-navy-900 transition-colors hover:border-gold-400">
                  <Icon name="pin" className="h-3.5 w-3.5 text-gold-500" /> {a}
                </motion.span>
              </Reveal>
            </li>
          ))}
        </ul>
        {c.officeLinks && (
          <Reveal delay={0.2} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            {c.officeLinks.map((l) => (
              <a key={l.href} href={l.href} className="btn btn-ghost-navy">{l.label} <Icon name="arrow" className="h-4 w-4" /></a>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */
export function ServiceBenefits({ c }: P) {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="ben-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow">Why Choose Us</p></Reveal>
          <Reveal delay={0.08}><h2 id="ben-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.6rem]">Benefits of a <span className="italic text-brand">family practice</span></h2></Reveal>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.benefits.map((b, n) => (
            <li key={b.title} className="h-full">
              <Reveal delay={n * 0.08} className="h-full">
                <motion.div whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="group relative h-full overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-7 shadow-sm transition-colors hover:border-gold-400">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300 transition-transform duration-500 group-hover:rotate-[360deg]"><Icon name={b.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-xl font-semibold text-navy-900">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/75">{b.text}</p>
                </motion.div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Visit steps ---------- */
const STEP_ICONS = ['phone', 'clock', 'heart', 'check'];
export function ServiceSteps({ c }: P) {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="steps-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.06]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">Your Visit</p></Reveal>
          <Reveal delay={0.08}><h2 id="steps-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">What to expect, <span className="gold-text italic">step by step</span></h2></Reveal>
          <Reveal delay={0.14}><p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/80">We keep every visit simple and personal, so you always know what comes next.</p></Reveal>
        </div>

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <motion.span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px origin-left bg-gradient-to-r from-gold-400 via-gold-400/60 to-gold-400 lg:block"
            initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.6, ease: 'easeOut' }}
          />
          <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.steps.map((st, n) => (
              <li key={st.title} className="h-full">
                <Reveal delay={n * 0.12} className="h-full">
                  <motion.div whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="group relative h-full">
                    <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold-400 bg-navy-950 text-gold-300 shadow-[0_0_0_6px_rgba(11,31,63,1)] transition-all duration-500 group-hover:bg-gold-400 group-hover:text-navy-950">
                      <Icon name={STEP_ICONS[n % STEP_ICONS.length]} className="h-6 w-6" />
                    </div>
                    <div className="relative -mt-7 h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] px-6 pb-7 pt-12 text-center backdrop-blur transition-colors duration-500 group-hover:border-gold-400/70 group-hover:bg-white/[0.09]">
                      <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-4 select-none font-serif text-[7rem] font-semibold leading-none text-white/[0.05]">{n + 1}</span>
                      <p className="relative text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-gold-300">Step {String(n + 1).padStart(2, '0')}</p>
                      <h3 className="relative mt-2 text-xl font-semibold">{st.title}</h3>
                      <p className="relative mt-3 leading-relaxed text-white/75">{st.text}</p>
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                    </div>
                  </motion.div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-gold-400/50 bg-gradient-to-r from-white/[0.08] to-white/[0.03] px-7 py-6 text-center backdrop-blur md:flex-row md:text-left">
            <div>
              <p className="font-serif text-2xl font-semibold">Ready to book your visit?</p>
              <p className="mt-1 text-white/75">Call the office or send us a message and we will take it from there.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
              <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function ServiceFaq({ c }: P) {
  return (
    <section className="section bg-ivory" aria-labelledby="faq-title">
      <div className="container-x relative mx-auto max-w-3xl">
        <div className="text-center">
          <Reveal><p className="eyebrow">Questions</p></Reveal>
          <Reveal delay={0.08}><h2 id="faq-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">{c.title} FAQs</h2></Reveal>
        </div>
        <div className="mt-10 grid gap-3">
          {c.faqs.map((f, n) => (
            <Reveal key={f.q} delay={n * 0.05}>
              <details className="group rounded-xl border border-navy-900/10 bg-white transition-colors open:border-gold-400">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300 transition-transform duration-300 group-open:rotate-90"><Icon name="chevR" className="h-4 w-4" /></span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-ink/80">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Other services ---------- */
export function ServiceOthers({ current }: { current: string }) {
  const reduce = useReducedMotion();
  const cur = ALL_SERVICES.find((s) => s.slug === current);
  const list = [...ALL_SERVICES.filter((s) => s.slug !== current && s.cat === cur?.cat), ...ALL_SERVICES.filter((s) => s.slug !== current && s.cat !== cur?.cat)].slice(0, 5);
  return (
    <section className="section bg-sand" aria-labelledby="oth-title">
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow">More Care</p></Reveal>
          <Reveal delay={0.08}><h2 id="oth-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">Other <span className="italic text-brand">services</span></h2></Reveal>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {list.map((s, n) => (
            <li key={s.slug}>
              <Reveal delay={n * 0.07} className="h-full">
                <motion.a href={`/services/${s.slug}`} whileHover={reduce ? undefined : { y: -6 }} className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-gold-400/40 p-5 text-white">
                  <img src={serviceImg(s)} alt="" width={600} height={800} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/45 to-transparent" />
                  <h3 className="font-serif text-lg leading-snug">{s.title}</h3>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
