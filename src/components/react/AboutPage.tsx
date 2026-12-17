import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';

/* ---------- Page header ---------- */
export function AboutHero() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <motion.img
        src="/images/about-1.webp"
        alt="A friendly staff member smiling with an older patient at the practice"
        width={2000}
        height={1333}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]"
        initial={{ scale: 1.02 }}
        animate={reduce ? undefined : { scale: [1.02, 1.12] }}
        transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/70 to-navy-900/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
      <div className="-z-10"><Orbs tone="dark" /></div>

      <div className="container-x py-20 md:py-28 lg:py-32">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-2 text-sm text-white/75"
        >
          <a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a>
          <Icon name="chevR" className="h-4 w-4 text-gold-400" />
          <span aria-current="page" className="text-gold-300">About</span>
        </motion.nav>
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="eyebrow text-gold-300">
            About Us
          </motion.p>
          <motion.h1
            id="about-title"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[2.3rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.8rem]"
          >
            Caring for Cecil County, <span className="gold-text italic">one family at a time</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/85"
          >
            Chesapeake Wellness Center is a family practice with offices in Cecilton and Elkton, Maryland, serving Cecil, Kent and Queen Anne&rsquo;s Counties.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Our story ---------- */
const FACTS = [
  { v: '2000', l: 'Cecilton practice founded' },
  { v: '2017', l: 'Elkton office opened' },
  { v: '2', l: 'Offices, one caring team' },
  { v: '3', l: 'Counties served' },
];

export function AboutStory() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="story-title">
      <Orbs tone="light" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal><p className="eyebrow">Our Story</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="story-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.7rem] lg:leading-[1.15]">
              A neighborhood practice built on <span className="italic text-brand">trust</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">
              The Cecilton practice was founded in 2000, and the Elkton office opened in 2017. Both are led by Dr. Paul Katz, DO, who is board-certified in family medicine, with added certifications in addiction medicine and anesthesiology.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              We offer primary and preventive care, help with long-term conditions such as diabetes, kidney disease and high blood pressure, addiction recovery programs, DOT, CDL and sports physicals, and on-site LabCorp testing for faster answers.
            </p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {FACTS.map((f, n) => (
              <Reveal key={f.l} delay={0.1 + n * 0.08}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -5 }}
                  className="h-full rounded-2xl border border-navy-900/10 bg-white p-4 text-center shadow-sm transition-colors hover:border-gold-400"
                >
                  <dd className="font-serif text-3xl font-semibold text-brand">{f.v}</dd>
                  <dt className="mt-1 text-[0.72rem] font-semibold uppercase leading-snug tracking-wider text-muted">{f.l}</dt>
                </motion.div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal x={30} y={0} className="relative">
          <motion.div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-500/60 to-transparent"
            animate={reduce ? undefined : { rotate: [0, 1.2, 0, -1.2, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-gold-400/50 bg-white">
            <img src="/images/about-2.webp" alt="A family doctor giving a high five to a young patient while her mother smiles" width={2000} height={1324} loading="lazy" className="aspect-[5/4] w-full object-cover" />
          </div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl border border-gold-500/60 bg-navy-950/95 px-4 py-3 text-white shadow-xl backdrop-blur sm:-left-6"
          >
            <Icon name="flask" className="h-7 w-7 text-gold-400" />
            <div>
              <p className="font-serif text-lg leading-tight">On-site LabCorp</p>
              <p className="text-[0.7rem] uppercase tracking-widest text-gold-300">Faster answers</p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Values ---------- */
const VALUES = [
  { icon: 'heart', title: 'Care for the whole family', text: 'From children to grandparents, every patient gets individual attention and a plan that fits their life.' },
  { icon: 'award', title: 'Board-certified expertise', text: 'Primary care and addiction medicine under one roof, led by an experienced physician.' },
  { icon: 'shield', title: 'Recovery with respect', text: 'Our addiction medicine programs meet people where they are, with care and without judgment.' },
  { icon: 'pin', title: 'Close to home', text: 'Two convenient offices in Cecilton and Elkton, so good care is never far away.' },
];

export function AboutValues() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-navy-900 text-white" aria-labelledby="values-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.06]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">What Guides Us</p></Reveal>
          <Reveal delay={0.08}><h2 id="values-title" className="mt-3 text-3xl font-semibold sm:text-4xl lg:text-[2.7rem]">Care you can <span className="gold-text italic">count on</span></h2></Reveal>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, n) => (
            <li key={v.title} className="h-full">
              <Reveal delay={n * 0.08} className="h-full">
                <motion.div
                  whileHover={reduce ? undefined : { y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur transition-colors hover:border-gold-400/70 hover:bg-white/[0.09]"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-300 to-gold-500 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-400/60 bg-navy-950 text-gold-300 transition-transform duration-500 group-hover:rotate-[360deg]">
                    <Icon name={v.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{v.text}</p>
                </motion.div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- How we care ---------- */
const CARE = [
  'Primary and preventive care for every age',
  'Diabetes, kidney disease and high blood pressure care',
  'Addiction recovery programs',
  'DOT, CDL and sports physicals',
  'On-site LabCorp lab services',
  'Most major insurance, including Medicare and Medicaid',
];

export function AboutCare() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-sand" aria-labelledby="care-title">
      <Orbs tone="light" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-30} y={0} className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-gold-400/50 bg-white shadow-xl">
            <motion.img
              src="/images/about-3.webp"
              alt="A female doctor talking with a smiling couple in a bright consultation room"
              width={2000} height={1297} loading="lazy"
              className="aspect-[5/4] w-full object-cover"
              whileHover={reduce ? undefined : { scale: 1.04 }} transition={{ duration: 0.8 }}
            />
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal><p className="eyebrow">How We Care</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="care-title" className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl lg:text-[2.7rem] lg:leading-[1.15]">
              Everything your family needs, <span className="italic text-brand">in one place</span>
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-3">
            {CARE.map((c, n) => (
              <li key={c}>
                <Reveal delay={0.1 + n * 0.06}>
                  <motion.div
                    whileHover={reduce ? undefined : { x: 6 }}
                    className="group flex items-center gap-4 rounded-xl border border-navy-900/10 bg-white/80 px-4 py-3 transition-colors hover:border-gold-400 hover:bg-white"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(201,155,40,0.45)]">
                      <img src="/images/logo-icon.webp" alt="" width={80} height={82} loading="lazy" className="h-5 w-auto" />
                    </span>
                    <span className="font-medium text-navy-900">{c}</span>
                  </motion.div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.5} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href="/#services" className="btn btn-ghost-navy">See Our Services</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
