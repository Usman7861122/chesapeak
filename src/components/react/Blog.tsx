import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { POSTS } from '../../lib/data';

export default function Blog() {
  const reduce = useReducedMotion();
  return (
    <section id="blog" className="section bg-ivory" aria-labelledby="blog-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow text-brand">Health Blog</p></Reveal>
            <Reveal delay={0.08}><h2 id="blog-title" className="text-4xl font-semibold text-navy-900 md:text-5xl">Insights for <span className="italic text-brand">Better Health</span></h2></Reveal>
          </div>
          <Reveal><a href="/blog" className="btn btn-ghost-navy">View All Articles <Icon name="arrow" className="h-4 w-4" /></a></Reveal>
        </div>

        <ul className="mt-12 grid gap-7 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.1} className="h-full">
                <motion.article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_20px_50px_-30px_rgba(11,31,63,0.5)]" whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
                  <a href={`/blog/${p.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                    <img src={p.img} alt="" width={1000} height={666} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                  </a>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="self-start rounded-full border border-gold-500/70 bg-gold-300/25 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-navy-900">{p.tag}</span>
                    <h3 className="mt-4 text-xl font-semibold leading-snug text-navy-900"><a href={`/blog/${p.slug}`} className="hover:text-brand">{p.title}</a></h3>
                    <p className="mt-3 flex-1 text-[0.95rem] text-muted">{p.excerpt}</p>
                    <a href={`/blog/${p.slug}`} className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-brand">
                      Read Article <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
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
