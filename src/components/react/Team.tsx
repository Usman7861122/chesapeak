import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { TEAM } from '../../lib/data';

export default function Team() {
  const reduce = useReducedMotion();
  return (
    <section id="team" className="section bg-ivory" aria-labelledby="team-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-brand">Our Team</p></Reveal>
          <Reveal delay={0.08}><h2 id="team-title" className="text-4xl font-semibold text-navy-900 md:text-5xl">The Friendly Faces <span className="italic text-brand">Behind Your Care</span></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 text-lg text-muted">Patients often tell us it feels like family. Meet the people who make every visit warm, organized and unhurried.</p></Reveal>
        </div>

        <ul className="mt-14 grid gap-7 md:grid-cols-3">
          {TEAM.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={i * 0.12} className="h-full">
                <motion.article
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(11,31,63,0.5)]"
                  whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" />
                  {/* Replace this monogram with a staff photo: <img src="/images/team-name.webp" ... /> */}
                  <div className="relative mx-auto mb-6 grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 ring-2 ring-gold-400 ring-offset-4 ring-offset-white transition-transform duration-500 group-hover:scale-105">
                    <span className="font-serif text-4xl font-semibold text-gold-300">{m.initials}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-navy-900">{m.name}</h3>
                  <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-brand">{m.role}</p>
                  <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">{m.bio}</p>
                  <div className="mt-auto pt-8">
                    <a href={m.name.startsWith('Patricia') ? '/providers/patricia-powell-cfnp' : m.cta.href} className="btn btn-ghost-navy w-full">
                      {m.cta.label} <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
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
