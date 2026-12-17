import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { Hero } from './ServicesPages';
import { TESTIMONIALS, SITE } from '../../lib/data';

const REVIEW_URL = 'https://www.google.com/search?q=Chesapeake+Wellness+Center+251+S.+Bohemia+Ave+Cecilton+MD+21913+reviews';

export function TestimonialsHero() {
  return <Hero id="tm-title" eyebrow="Testimonials" img="/images/about-1.webp" alt="A friendly staff member smiling with an older patient" title={<>Kind words from <span className="gold-text italic">our patients</span></>} lede="Many of our patients have been with us for 15 to 20 years. Here is what they say about the care they receive." crumbs={[{ label: 'Testimonials' }]} />;
}

export function TestimonialsGrid() {
  const reduce = useReducedMotion();
  return (
    <section className="section bg-ivory" aria-labelledby="tmg-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <h2 id="tmg-title" className="sr-only">Patient reviews</h2>
        <ul className="columns-1 gap-7 space-y-7 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t, i) => (
            <li key={t.name} className="break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08}>
                <motion.figure whileHover={reduce ? undefined : { y: -6 }} className="rounded-2xl border border-navy-900/10 bg-white p-8 shadow-[0_20px_50px_-34px_rgba(11,31,63,0.5)]">
                  <div className="flex gap-1 text-gold-500" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, k) => <Icon key={k} name="star" className="h-5 w-5" />)}</div>
                  <blockquote className="mt-4 leading-relaxed text-navy-900/90">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm font-semibold text-brand">{t.name}</figcaption>
                </motion.figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <p className="text-lg text-muted">Had a good visit? We would be grateful for your review.</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Write a Google Review <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.bookHref} className="btn btn-ghost-navy">Book an Appointment</a>
          </div>
        </div>
      </div>
    </section>
  );
}
