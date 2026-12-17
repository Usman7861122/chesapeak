import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { Hero } from './ServicesPages';
import { SITE } from '../../lib/data';
import { POSTS, fmtDate, readMins, type Post } from '../../lib/blog';

export function BlogHero() {
  return (
    <Hero id="blog-title" eyebrow="Health Blog" img="/images/about-2.webp" alt="A provider talking with a patient"
      title={<>Insights for <span className="gold-text italic">better health</span></>}
      lede="Plain-language advice from our team on common concerns, from blood pressure to back pain."
      crumbs={[{ label: 'Blog' }]} />
  );
}

function Card({ p, n }: { p: Post; n: number }) {
  const reduce = useReducedMotion();
  return (
    <Reveal delay={(n % 3) * 0.08} className="h-full">
      <motion.article whileHover={reduce ? undefined : { y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-[0_20px_50px_-30px_rgba(11,31,63,0.5)]">
        <a href={`/blog/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
          <img src={p.img} alt="" width={1000} height={666} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
        </a>
        <div className="flex flex-1 flex-col p-7">
          <div className="flex items-center gap-3 text-[0.75rem] text-muted"><span className="rounded-full border border-gold-500/70 bg-gold-300/25 px-3 py-1 font-semibold uppercase tracking-[0.16em] text-navy-900">{p.tag}</span><span>{readMins(p)} min read</span></div>
          <h3 className="mt-4 text-xl font-semibold leading-snug text-navy-900"><a href={`/blog/${p.slug}`} className="hover:text-brand">{p.title}</a></h3>
          <p className="mt-3 flex-1 text-[0.95rem] text-muted">{p.excerpt}</p>
          <a href={`/blog/${p.slug}`} className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-brand">Read Article <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></a>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function BlogGrid() {
  const tags = ['All', ...Array.from(new Set(POSTS.map((p) => p.tag)))];
  const [tag, setTag] = useState('All');
  const list = tag === 'All' ? POSTS : POSTS.filter((p) => p.tag === tag);
  return (
    <section className="section bg-ivory" aria-labelledby="bg-title">
      <Orbs tone="light" />
      <div className="container-x relative">
        <h2 id="bg-title" className="sr-only">All articles</h2>
        <ul className="flex flex-wrap justify-center gap-2.5" aria-label="Filter by topic">
          {tags.map((t) => (
            <li key={t}><button type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${tag === t ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-900/20 bg-white text-navy-900 hover:border-gold-500'}`}>{t}</button></li>
          ))}
        </ul>
        <ul className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <li key={p.slug}><Card p={p} n={i} /></li>)}
        </ul>
      </div>
    </section>
  );
}

export function ArticleHero({ p }: { p: Post }) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="art-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <motion.img src={p.img} alt={p.alt} width={2000} height={1333} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" initial={{ scale: 1.02 }} animate={reduce ? undefined : { scale: [1.02, 1.1] }} transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/45" />
      <div className="-z-10"><Orbs tone="dark" /></div>
      <div className="container-x py-20 md:py-28">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/75">
          <a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a><Icon name="chevR" className="h-4 w-4 text-gold-400" />
          <a href="/blog" className="inline-flex min-h-9 items-center hover:text-gold-300">Blog</a><Icon name="chevR" className="h-4 w-4 text-gold-400" />
          <span aria-current="page" className="text-gold-300">{p.tag}</span>
        </nav>
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="eyebrow text-gold-300">{p.tag}</motion.p>
          <motion.h1 id="art-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="text-[2rem] font-semibold leading-[1.15] sm:text-4xl lg:text-[3rem]">{p.title}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 text-[0.95rem] text-white/80">{fmtDate(p.date)} &middot; {readMins(p)} min read &middot; Chesapeake Wellness Center</motion.p>
        </div>
      </div>
    </section>
  );
}

export function ArticleBody({ p }: { p: Post }) {
  return (
    <section className="section bg-ivory">
      <div className="container-x relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="max-w-3xl">
          <Reveal><p className="text-xl leading-relaxed text-navy-900">{p.intro}</p></Reveal>
          {p.sections.map((s) => (
            <Reveal key={s.h}>
              <h2 className="mt-10 text-2xl font-semibold text-navy-900 sm:text-3xl">{s.h}</h2>
              {s.p?.map((t, i) => <p key={i} className="mt-4 text-[1.05rem] leading-relaxed text-muted">{t}</p>)}
              {s.list && (
                <ul className="mt-4 space-y-2.5">
                  {s.list.map((l) => (<li key={l} className="flex items-start gap-3 text-[1.02rem] leading-relaxed text-navy-900/90"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/25"><Icon name="check" className="h-3 w-3 text-gold-600" /></span>{l}</li>))}
                </ul>
              )}
            </Reveal>
          ))}
          <Reveal>
            <div className="mt-12 rounded-2xl border border-gold-400/50 bg-white p-7">
              <h2 className="text-xl font-semibold text-navy-900">Ready to talk with a provider?</h2>
              <p className="mt-2 text-muted">Call us at {SITE.phone} or request a visit at our Elkton or Cecilton office. We accept Medicare, Medicaid and most major insurance plans.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row"><a href={SITE.bookHref} className="btn btn-gold">Book an Appointment <Icon name="arrow" className="h-4 w-4" /></a><a href={SITE.phoneHref} className="btn btn-ghost-navy"><Icon name="phone" className="h-4 w-4" /> {SITE.phone}</a></div>
            </div>
            <p className="mt-6 text-sm text-muted">This article is general information and not medical advice. See our <a href="/medical-disclaimer" className="font-semibold text-brand underline">Medical Disclaimer</a>. In an emergency, call 911.</p>
          </Reveal>
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start" aria-label="Related">
          <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
            <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-navy-900/70">Keep reading</h2>
            <ul className="mt-4 space-y-4">
              {p.related.map((r) => POSTS.find((x) => x.slug === r)).filter(Boolean).map((x) => (
                <li key={x!.slug}><a href={`/blog/${x!.slug}`} className="group block"><span className="text-[0.7rem] font-semibold uppercase tracking-wider text-brand">{x!.tag}</span><span className="mt-1 block font-semibold leading-snug text-navy-900 group-hover:text-brand">{x!.title}</span></a></li>
              ))}
            </ul>
            <a href="/blog" className="btn btn-ghost-navy mt-6 w-full">All Articles</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
