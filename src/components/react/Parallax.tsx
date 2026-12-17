import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import { SITE } from '../../lib/data';

export default function Parallax() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="parallax-title" className="parallax-fixed relative grid min-h-[34rem] place-items-center overflow-hidden text-center text-white md:min-h-[40rem] lg:text-left" style={{ backgroundImage: "url('/images/parallax.webp')", backgroundPosition: '80% center' }}>
      <div className="absolute inset-0 bg-navy-950/75 lg:bg-gradient-to-r lg:from-navy-950/95 lg:via-navy-900/70 lg:to-transparent" />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/4 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/20 blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="container-x relative py-24">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="eyebrow justify-center text-gold-300 lg:justify-start">
          Cecil &middot; Kent &middot; Queen Anne&rsquo;s Counties
        </motion.p>
        <motion.h2
          id="parallax-title"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}
          className="mx-auto max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:mx-0 lg:max-w-xl xl:text-6xl"
        >
          Healthy Families Build <span className="gold-text italic">Stronger Communities</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="mx-auto mt-6 max-w-2xl text-lg text-white/90 lg:mx-0 lg:max-w-lg">
          For more than two decades we have cared for neighbors along the Chesapeake, one patient and one family at a time.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.45 }} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
          <a href={SITE.bookHref} className="btn btn-gold">Schedule a Visit <Icon name="arrow" className="h-4 w-4" /></a>
          <a href={SITE.phoneHref} className="btn btn-ghost-light"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a>
        </motion.div>
      </div>
    </section>
  );
}
