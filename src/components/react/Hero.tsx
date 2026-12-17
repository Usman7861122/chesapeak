import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import { HERO_PHRASES, SITE } from '../../lib/data';

const STATS = [
  { v: '4.9', l: 'Patient rating' },
  { v: '25+', l: 'Years serving the community' },
  { v: '2', l: 'Offices: Cecilton & Elkton' },
  { v: '18', l: 'Insurance plans accepted' },
];

const SLIDES = [
  { src: '/images/hero.webp', alt: 'A doctor holding the hand of a smiling senior patient', pos: 'object-[70%_center]' },
  { src: '/images/hero-2.webp', alt: 'A smiling doctor in teal scrubs talking with a patient', pos: 'object-[60%_center]' },
  { src: '/images/hero-3.webp', alt: 'A doctor consulting with a senior patient in a bright clinic', pos: 'object-[65%_center]' },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % HERO_PHRASES.length), 3200);
    return () => clearInterval(t);
  }, [reduce]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setSlide((n) => (n + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [reduce, paused, slide]);

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-navy-950 text-white md:min-h-[calc(100svh-7.5rem)]">
      {/* Background slideshow: crossfade with slow cinematic zoom */}
      {SLIDES.map((sl, n) => (
        <motion.img
          key={sl.src}
          src={sl.src}
          alt={n === slide ? sl.alt : ''}
          aria-hidden={n !== slide}
          width={2400}
          height={1600}
          fetchPriority={n === 0 ? 'high' : 'low'}
          loading={n === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 -z-20 h-full w-full object-cover ${sl.pos}`}
          initial={false}
          animate={{ opacity: n === slide ? 1 : 0, scale: reduce ? 1.02 : n === slide ? 1.12 : 1.02 }}
          transition={{ opacity: { duration: 1.4, ease: 'easeInOut' }, scale: { duration: 9, ease: 'linear' } }}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/90 via-navy-900/45 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
      <div className="-z-10"><Orbs tone="dark" /></div>

      <div className="container-x flex flex-1 items-center py-16 md:py-20">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            className="eyebrow text-gold-300"
          >
            Family Practice &amp; Addiction Medicine &middot; Elkton &amp; Cecilton, MD
          </motion.p>

          <h1 id="hero-title" className="text-[2.35rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[4rem]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            >
              Compassionate Care for
            </motion.span>
            <span className="relative mt-2 block min-h-[1.2em]" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i}
                  className="gold-text block italic"
                  initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduce ? undefined : { opacity: 0, y: -28, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {HERO_PHRASES[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="sr-only"> {HERO_PHRASES.join(', ')}</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/85"
          >
            Led by Dr. Paul Katz, DO, our team delivers trusted primary care, addiction medicine and DOT &amp; CDL physicals to families across Cecil, Kent and Queen Anne&rsquo;s Counties.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a>
            <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
          </motion.div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="container-x relative z-10 -mb-2 flex items-center gap-1 pb-3" role="group" aria-label="Hero photo slides">
        {SLIDES.map((sl, n) => (
          <button
            key={sl.src}
            type="button"
            onClick={() => { setSlide(n); setPaused(true); }}
            aria-label={`Show photo ${n + 1} of ${SLIDES.length}`}
            aria-current={n === slide}
            className="group grid h-11 w-11 place-items-center"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${n === slide ? 'w-8 bg-gold-400' : 'w-3 bg-white/50 group-hover:bg-white/80'}`} />
          </button>
        ))}
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7 }}
        className="relative border-t border-white/15 bg-navy-950/55 backdrop-blur-md"
      >
        <dl className="container-x grid grid-cols-2 gap-y-5 py-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="md:border-l md:border-white/15 md:pl-6 md:first:border-0 md:first:pl-0">
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-serif text-3xl font-semibold text-gold-300">{s.v}</dd>
              <dd className="text-[0.8rem] uppercase tracking-wider text-white/75">{s.l}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-white/15">
          <p className="container-x flex items-start gap-3 py-4 text-[0.95rem] leading-relaxed text-white/80">
            <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
            <span>Patients are welcome from across Elkton, Cecilton and the greater Cecil, Kent and Queen Anne&rsquo;s County area.</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
