import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { TESTIMONIALS } from '../../lib/data';

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [reduce, paused, go]);

  const t = TESTIMONIALS[i];
  return (
    <section id="testimonials" className="section bg-navy-950 text-white" aria-labelledby="testi-title">
      <Orbs tone="dark" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><p className="eyebrow text-gold-300">Patient Stories</p></Reveal>
          <Reveal delay={0.08}><h2 id="testi-title" className="text-4xl font-semibold md:text-5xl">Trusted by Families <span className="gold-text italic">for Years</span></h2></Reveal>
          <Reveal delay={0.16}>
            <div className="mt-5 flex items-center justify-center gap-3" aria-label="Rated 4.9 out of 5">
              <span className="flex text-gold-400">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" fill className="h-5 w-5" />)}</span>
              <span className="font-semibold">4.9 patient rating</span>
            </div>
          </Reveal>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-4xl"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl border border-gold-400/40 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-sm sm:p-14">
            <Icon name="quote" className="absolute right-8 top-8 h-16 w-16 text-gold-400/25" />
            <div aria-live="polite" className="relative min-h-[15rem] sm:min-h-[13rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={reduce ? false : { opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <blockquote className="font-serif text-xl italic leading-relaxed sm:text-2xl">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-400 font-serif text-lg font-semibold text-navy-950">{t.name.charAt(0).toUpperCase()}</span>
                    <span>
                      <span className="block font-semibold capitalize">{t.name}</span>
                      <span className="text-[0.8rem] uppercase tracking-widest text-gold-300">Patient review</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-md border border-white/40 transition hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950"><Icon name="chevL" /></button>
            <div className="flex items-center">
              {TESTIMONIALS.map((_, d) => (
                <button key={d} type="button" onClick={() => setI(d)} aria-label={`Show review ${d + 1}`} aria-current={d === i} className="grid h-11 w-7 place-items-center">
                  <span className={`block h-2 rounded-full transition-all duration-300 ${d === i ? 'w-7 bg-gold-400' : 'w-2 bg-white/40'}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-md border border-white/40 transition hover:border-gold-400 hover:bg-gold-400 hover:text-navy-950"><Icon name="chevR" /></button>
          </div>
        </div>

        <Reveal className="mt-10 text-center"><a href="/testimonials" className="btn btn-ghost-light">Read More Reviews</a></Reveal>
      </div>
    </section>
  );
}
