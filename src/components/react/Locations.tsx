import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { SITE } from '../../lib/data';

export default function Locations() {
  const reduce = useReducedMotion();
  return (
    <section id="locations" className="section bg-sand" aria-labelledby="loc-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-brand">Our Locations</p></Reveal>
          <Reveal delay={0.08}><h2 id="loc-title" className="text-4xl font-semibold text-navy-900 md:text-5xl">Two Offices, <span className="italic text-brand">One Caring Team</span></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 text-lg text-muted">Visit us in Cecilton or Elkton. Serving patients across Cecil, Kent and Queen Anne&rsquo;s Counties.</p></Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {SITE.locations.map((l, i) => {
            const q = encodeURIComponent(`${SITE.name}, ${l.street}, ${l.city}`);
            return (
              <Reveal key={l.id} delay={i * 0.12} className="h-full">
                <motion.article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_25px_60px_-30px_rgba(11,31,63,0.55)]" whileHover={reduce ? undefined : { y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
                  <div className="relative h-64 overflow-hidden bg-navy-900">
                    <iframe
                      title={`Map of the ${l.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${q}&output=embed`}
                      className="h-full w-full border-0 [filter:saturate(0.85)_contrast(1.05)] transition duration-700 group-hover:[filter:none]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-brand">{l.name}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-navy-900">{l.street}<br />{l.city}</h3>
                    <p className="mt-2 text-muted">{l.note}</p>
                    <ul className="mt-6 space-y-3 text-[0.95rem] text-navy-900">
                      <li className="flex gap-3"><Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" /><a href={SITE.phoneHref} className="font-semibold hover:text-brand">{SITE.phone}</a></li>
                      <li className="flex gap-3"><Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" /><span>Office hours: please call to confirm</span></li>
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener" className="btn btn-gold">Get Directions <Icon name="arrow" className="h-4 w-4" /></a>
                      <a href={SITE.phoneHref} className="btn btn-ghost-navy">Call This Office</a>
                    </div>
                    <a href={`/services/family-medicine/${l.id}`} className="group/link mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:text-navy-900">
                      Family Medicine in {l.id === 'elkton' ? 'Elkton' : 'Cecilton'}
                      <Icon name="arrow" className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
