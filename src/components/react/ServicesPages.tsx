import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';
import { ALL_SERVICES, CATEGORIES, catOf, serviceImg, type ServiceItem } from '../../lib/services';

/* ---------- Shared page hero ---------- */
export function Hero({ eyebrow, title, lede, img, alt, pos = 'object-center', crumbs, id }: { eyebrow: string; title: ReactNode; lede: string; img: string; alt: string; pos?: string; crumbs: { label: string; href?: string }[]; id: string }) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby={id} className="relative isolate overflow-hidden bg-navy-950 text-white">
      <motion.img src={img} alt={alt} width={2000} height={1333} fetchPriority="high" className={`absolute inset-0 -z-20 h-full w-full object-cover ${pos}`} initial={{ scale: 1.02 }} animate={reduce ? undefined : { scale: [1.02, 1.12] }} transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/65 to-navy-900/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
      <div className="-z-10"><Orbs tone="dark" /></div>
      <div className="container-x py-20 md:py-28 lg:py-32">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75">
          <a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a>
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              <Icon name="chevR" className="h-4 w-4 text-gold-400" />
              {c.href ? <a href={c.href} className="inline-flex min-h-9 items-center hover:text-gold-300">{c.label}</a> : <span aria-current="page" className="text-gold-300">{c.label}</span>}
            </span>
          ))}
        </motion.nav>
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="eyebrow text-gold-300">{eyebrow}</motion.p>
          <motion.h1 id={id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-[2.3rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.8rem]">{title}</motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{lede}</motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </motion.div>
        </div>
      </div>
      <div className="border-t border-white/15 bg-navy-950/40 backdrop-blur-sm">
        <p className="container-x flex items-start gap-3 py-4 text-[0.95rem] leading-relaxed text-white/80">
          <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
          <span>Patients are welcome from across Elkton, Cecilton and the greater Cecil, Kent and Queen Anne&rsquo;s County area.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Service card ---------- */
function Card({ s, n = 0 }: { s: ServiceItem; n?: number }) {
  const reduce = useReducedMotion();
  return (
    <Reveal delay={Math.min(n, 5) * 0.06} className="h-full">
      <motion.a href={`/services/${s.slug}`} whileHover={reduce ? undefined : { y: -6 }} className="group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl border border-gold-400/40 p-6 text-white shadow-[0_25px_60px_-30px_rgba(11,31,63,0.6)]">
        <img src={serviceImg(s)} alt="" width={800} height={900} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/5" />
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-300">{catOf(s.cat).title}</p>
        <h3 className="mt-2 font-serif text-2xl leading-snug">{s.title}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-white/80">{s.desc}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">Learn more <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
      </motion.a>
    </Reveal>
  );
}

/* ---------- /services ---------- */
export function ServicesHero() {
  return (
    <Hero
      id="services-title" eyebrow="Our Services"
      title={<>Complete care for <span className="gold-text italic">your whole family</span></>}
      lede="From family medicine and addiction recovery to DOT physicals and on-site lab testing, find the care you need in one place."
      img="/images/about-1.webp" alt="A friendly staff member smiling with an older patient" pos="object-[60%_center]"
      crumbs={[{ label: 'Services' }]}
    />
  );
}

export function ServicesCatalog() {
  const [active, setActive] = useState('all');
  const list = active === 'all' ? ALL_SERVICES : ALL_SERVICES.filter((s) => s.cat === active);
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="catalog-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow">All Services</p></Reveal>
          <Reveal delay={0.08}><h2 id="catalog-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.6rem]">Find the <span className="italic text-brand">care you need</span></h2></Reveal>
        </div>
        <div role="group" aria-label="Filter services by category" className="mt-10 flex flex-wrap justify-center gap-2.5">
          {[{ slug: 'all', title: `All (${ALL_SERVICES.length})` }, ...CATEGORIES.map((c) => ({ slug: c.slug, title: c.title }))].map((c) => (
            <button key={c.slug} type="button" aria-pressed={active === c.slug} onClick={() => setActive(c.slug)} className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-all duration-300 ${active === c.slug ? 'border-navy-900 bg-navy-900 text-gold-300 shadow-lg' : 'border-navy-900/20 bg-white text-navy-900 hover:border-gold-400'}`}>
              {c.title}
            </button>
          ))}
        </div>
        <motion.ul layout={!reduce} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((s, n) => (
              <motion.li key={s.slug} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                <Card s={s} n={n} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

export function ServicesCategories() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="cats-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.06]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">Browse by Category</p></Reveal>
          <Reveal delay={0.08}><h2 id="cats-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.6rem]">Four ways to <span className="gold-text italic">find your care</span></h2></Reveal>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, n) => (
            <li key={c.slug} className="h-full">
              <Reveal delay={n * 0.08} className="h-full">
                <motion.a href={`/services/category/${c.slug}`} whileHover={reduce ? undefined : { y: -8 }} className="group relative block h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur transition-colors hover:border-gold-400/70 hover:bg-white/[0.09]">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-400/60 bg-navy-950 text-gold-300 transition-transform duration-500 group-hover:rotate-[360deg]"><Icon name={c.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{c.lede}</p>
                  <p className="mt-4 text-sm font-semibold text-gold-300">{ALL_SERVICES.filter((s) => s.cat === c.slug).length} services <Icon name="arrow" className="inline h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Category pages ---------- */
export function CategoryHero({ slug }: { slug: string }) {
  const c = catOf(slug);
  return (
    <Hero
      id="cat-title" eyebrow="Our Services"
      title={<>{c.title} in <span className="gold-text italic">Elkton &amp; Cecilton, MD</span></>}
      lede={c.lede} img={c.img} alt={c.alt}
      crumbs={[{ label: 'Services', href: '/services' }, { label: c.title }]}
    />
  );
}

export function CategoryIntro({ slug }: { slug: string }) {
  const c = catOf(slug);
  const count = ALL_SERVICES.filter((s) => s.cat === slug).length;
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="catintro-title">
      <Orbs tone="light" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <Reveal><p className="eyebrow">Overview</p></Reveal>
          <Reveal delay={0.08}><h2 id="catintro-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">{c.title} <span className="italic text-brand">at Chesapeake Wellness Center</span></h2></Reveal>
          {c.intro.map((t, n) => <Reveal key={n} delay={0.14 + n * 0.06}><p className="mt-5 text-lg leading-relaxed text-ink/80">{t}</p></Reveal>)}
        </div>
        <Reveal x={30} y={0}>
          <div className="grid grid-cols-2 gap-4">
            {[{ v: String(count), l: 'Services in this category' }, { v: '2', l: 'Offices: Cecilton & Elkton' }].map((f) => (
              <motion.div key={f.l} whileHover={reduce ? undefined : { y: -5 }} className="rounded-2xl border border-navy-900/10 bg-white p-6 text-center shadow-sm transition-colors hover:border-gold-400">
                <p className="font-serif text-4xl font-semibold text-brand">{f.v}</p>
                <p className="mt-1 text-[0.72rem] font-semibold uppercase tracking-wider text-muted">{f.l}</p>
              </motion.div>
            ))}
            <a href={SITE.phoneHref} className="btn btn-gold col-span-2"><Icon name="phone" className="h-4 w-4" /> Call {SITE.phone}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CategoryGrid({ slug }: { slug: string }) {
  const c = catOf(slug);
  const list = ALL_SERVICES.filter((s) => s.cat === slug);
  return (
    <section className="section bg-sand" aria-labelledby="catgrid-title">
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow">Services</p></Reveal>
          <Reveal delay={0.08}><h2 id="catgrid-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">Our {c.title} services</h2></Reveal>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, n) => <li key={s.slug}><Card s={s} n={n} /></li>)}
        </ul>
      </div>
    </section>
  );
}

export function OtherCategories({ current }: { current: string }) {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="othcat-title">
      <Orbs tone="dark" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">Keep Exploring</p></Reveal>
          <Reveal delay={0.08}><h2 id="othcat-title" className="mt-3 text-3xl font-semibold sm:text-4xl">Other care <span className="gold-text italic">categories</span></h2></Reveal>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {CATEGORIES.filter((c) => c.slug !== current).map((c, n) => (
            <li key={c.slug}>
              <Reveal delay={n * 0.08} className="h-full">
                <motion.a href={`/services/category/${c.slug}`} whileHover={reduce ? undefined : { y: -6 }} className="group flex h-full items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.05] p-6 transition-colors hover:border-gold-400/70">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/60 bg-navy-950 text-gold-300"><Icon name={c.icon} className="h-5 w-5" /></span>
                  <span>
                    <span className="block font-serif text-lg font-semibold">{c.title}</span>
                    <span className="mt-1 block text-sm text-white/70">{ALL_SERVICES.filter((s) => s.cat === c.slug).length} services</span>
                  </span>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
