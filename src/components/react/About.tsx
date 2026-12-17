import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';

const POINTS = [
  { text: 'Board-certified in primary care and addiction medicine' },
  { text: 'Individual care for every member of your family' },
  { text: 'On-site LabCorp testing for faster answers' },
  { text: 'Two convenient offices in Cecilton and Elkton' },
];

export default function About() {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="section bg-ivory" aria-labelledby="about-title">
      <Orbs tone="light" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal x={-30} y={0} className="relative">
          <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-full w-full rounded-3xl border border-gold-500/70" />
          <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_rgba(11,31,63,0.55)]">
            <motion.img
              src="/images/about.webp" alt="Bright, welcoming waiting room at a modern medical clinic" width={1400} height={933} loading="lazy"
              className="aspect-[4/3.4] w-full object-cover"
              whileHover={reduce ? undefined : { scale: 1.05 }} transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
          </div>
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-3 bottom-8 rounded-2xl border border-gold-500/60 bg-navy-900 px-6 py-5 text-white shadow-xl sm:-right-8"
          >
            <p className="font-serif text-4xl font-semibold text-gold-300">2000</p>
            <p className="text-[0.75rem] uppercase tracking-widest text-white/80">Caring for families<br />since</p>
          </motion.div>
        </Reveal>

        <div>
          <Reveal><p className="eyebrow text-brand">About Our Practice</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="about-title" className="text-4xl font-semibold leading-tight text-navy-900 md:text-5xl">
              Personal Care, <span className="italic text-brand">Rooted in Community</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg text-muted">
              Chesapeake Wellness Center is a family practice and addiction medicine clinic serving Cecil, Kent and Queen Anne&rsquo;s Counties. Dr. Paul Katz opened our Cecilton practice in 2000 and added the Elkton office in January 2017.
            </p>
            <p className="mt-4 text-lg text-muted">
              We believe in individualized care for each family member, in taking the time to listen, and in building relationships that last for years.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <li key={p.text} className="h-full">
                <Reveal delay={0.2 + i * 0.07} className="h-full">
                  <motion.div
                    className="group relative flex h-full cursor-default items-start gap-3 overflow-hidden rounded-xl border border-transparent p-3 text-[0.95rem] font-medium text-navy-900 transition-colors duration-300 hover:border-gold-500/60 hover:bg-white hover:shadow-[0_18px_40px_-22px_rgba(11,31,63,0.55)]"
                    whileHover={reduce ? undefined : { y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gold-400 transition-transform duration-300 group-hover:scale-y-100" />
                    <span className="mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(201,155,40,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_0_2px_rgba(201,155,40,0.9),0_8px_18px_-6px_rgba(10,25,60,0.35)]">
                      <img src="/images/logo-icon.webp" alt="" width={80} height={82} loading="lazy" className="h-6 w-auto transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{p.text}</span>
                  </motion.div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3">
            <a href="/about" className="btn btn-ghost-navy">Learn More About Us <Icon name="arrow" className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
