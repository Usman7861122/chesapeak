import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { MORE_SERVICES, SERVICES } from '../../lib/data';

export default function Services() {
  const reduce = useReducedMotion();
  const loop = [...MORE_SERVICES, ...MORE_SERVICES];
  return (
    <section id="services" className="section bg-sand" aria-labelledby="services-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-brand">Our Services</p></Reveal>
          <Reveal delay={0.08}>
            <h2 id="services-title" className="text-4xl font-semibold text-navy-900 md:text-5xl">Complete Care, <span className="italic text-brand">Close to Home</span></h2>
          </Reveal>
          <Reveal delay={0.16}><p className="mt-5 text-lg text-muted">From everyday primary care to specialized recovery support, everything your family needs under one trusted roof.</p></Reveal>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 3) * 0.1}>
                <motion.a
                  href={`/services/${s.slug}`}
                  className="group relative block aspect-[4/4.6] overflow-hidden rounded-2xl border border-navy-900/10 shadow-[0_20px_50px_-25px_rgba(11,31,63,0.6)]"
                  whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <img src={s.img} alt={s.alt} width={1200} height={800} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/55 to-navy-900/5 transition-opacity duration-500" />
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <h3 className="text-2xl font-semibold">{s.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-[0.95rem] leading-relaxed text-white/90 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100 max-lg:max-h-40 max-lg:opacity-100">{s.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-2 border-b border-gold-400 pb-1 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-gold-300">
                      See More <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </motion.a>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <Reveal><a href="/services" className="btn btn-ghost-navy">See All Services <Icon name="arrow" className="h-4 w-4" /></a></Reveal>
        </div>
      </div>

      {/* Also offered: scrolling chips */}
      <div className="relative mt-16 overflow-hidden border-y border-navy-900/10 bg-ivory/70 py-5" aria-label="More services we offer">
        <div className="flex w-max animate-marquee gap-3 [animation-duration:70s] hover:[animation-play-state:paused]">
          {loop.map((m, i) => (
            <span key={i} aria-hidden={i >= MORE_SERVICES.length} className="whitespace-nowrap rounded-full border border-navy-900/15 bg-white px-5 py-2 text-[0.85rem] font-semibold text-navy-800">{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
