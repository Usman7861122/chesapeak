import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';

const CREDENTIALS = [
  'Primary Care Medicine', 'Addiction Medicine', 'Osteopathy', 'Anesthesiology',
];
const FACTS = [
  { v: '2000', l: 'Cecilton practice founded' },
  { v: '2017', l: 'Elkton office opened' },
  { v: '1993', l: 'Residency, Philadelphia College of Osteopathic Medicine' },
];

export default function Provider() {
  const reduce = useReducedMotion();
  return (
    <section id="provider" className="section bg-navy-900 text-white" aria-labelledby="provider-title">
      <Orbs tone="dark" />
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.06]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal x={-30} y={0} className="relative mx-auto w-full max-w-md">
          <motion.div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-gold-300 via-gold-500 to-transparent opacity-80"
            animate={reduce ? undefined : { rotate: [0, 1.5, 0, -1.5, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/50 bg-navy-800">
            <img src="/images/dr-katz.webp" alt="Dr. Paul Katz, DO, board-certified family and addiction medicine physician" width={900} height={978} loading="lazy" className="aspect-[4/4.4] w-full object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950 to-transparent p-6 pt-20">
              <p className="font-serif text-xl">Paul Katz, DO</p>
              <p className="text-[0.8rem] uppercase tracking-widest text-gold-300">DFASAM &middot; FACA</p>
            </div>
          </div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-4 top-10 flex items-center gap-3 rounded-xl border border-gold-500/60 bg-navy-950/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-10"
          >
            <Icon name="award" className="h-7 w-7 text-gold-400" />
            <p className="text-[0.78rem] font-semibold uppercase leading-tight tracking-wider">4&times; Board<br />Certified</p>
          </motion.div>
        </Reveal>

        <div>
          <Reveal><p className="eyebrow text-gold-300">Our Main Provider</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="provider-title" className="text-4xl font-semibold leading-tight md:text-5xl">Paul Katz, DO, DFASAM, FACA</h2>
            <p className="mt-3 text-lg text-gold-300">Primary Care Physician &amp; Addiction Medicine Specialist</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-white/85">
              Dr. Katz completed his residency at the Philadelphia College of Osteopathic Medicine in 1993 and went on to serve there as medical director, primary care practitioner and teaching faculty. He is a Distinguished Fellow of the American Board of Addiction Medicine and a Fellow of the American College of Anesthesiology.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              His approach is personable and educational: individualized care for each family member and recovery programs tailored to each addiction patient. He is also a Federal Motor Carrier Safety Administration Certified Medical Examiner for DOT and CDL physicals.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <h3 className="mt-8 text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-white/70">Board Certifications</h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex items-center gap-2 rounded-md border border-gold-400/50 bg-white/5 px-4 py-2 text-[0.88rem] font-semibold text-white">
                  <Icon name="check" className="h-4 w-4 text-gold-400" /> {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <dl className="mt-9 grid grid-cols-1 gap-5 border-t border-white/15 pt-7 sm:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.l}>
                  <dd className="font-serif text-3xl font-semibold text-gold-300">{f.v}</dd>
                  <dt className="mt-1 text-[0.82rem] leading-snug text-white/75">{f.l}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.38} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.bookHref} className="btn btn-gold">Book With Dr. Katz <Icon name="arrow" className="h-4 w-4" /></a>
            <a href="/providers/paul-katz-do" className="btn btn-ghost-light">View Full Profile</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
