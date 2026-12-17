import { motion } from 'framer-motion';
import Icon from './ui/Icon';
import Reveal from './ui/Reveal';
import Orbs from './ui/Orbs';
import { LEGAL, type LegalDoc } from '../../lib/legal';

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function LegalHero({ d }: { d: LegalDoc }) {
  return (
    <section aria-labelledby="legal-title" className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="-z-10"><Orbs tone="dark" /></div>
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 -z-10 text-white/[0.06]" />
      <div className="container-x py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-white/75"><a href="/" className="inline-flex min-h-9 items-center hover:text-gold-300">Home</a><Icon name="chevR" className="h-4 w-4 text-gold-400" /><span aria-current="page" className="text-gold-300">{d.short}</span></nav>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="eyebrow text-gold-300">{d.eyebrow}</motion.p>
        <motion.h1 id="legal-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[2.2rem] font-semibold leading-tight sm:text-5xl">{d.title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-5 max-w-2xl text-lg text-white/85">{d.lede}</motion.p>
        <p className="mt-4 text-sm text-gold-300">Last updated {d.updated}</p>
      </div>
    </section>
  );
}

export function LegalBody({ d }: { d: LegalDoc }) {
  return (
    <section className="section bg-ivory">
      <div className="container-x relative grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-navy-900/10 bg-white p-6">
            <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-navy-900/70">On this page</h2>
            <ul className="mt-4 space-y-1.5 text-[0.92rem]">{d.sections.map((s) => <li key={s.h}><a href={`#${slugify(s.h)}`} className="block py-1 text-muted hover:text-brand">{s.h}</a></li>)}</ul>
          </div>
        </nav>
        <article className="max-w-3xl">
          {d.sections.map((s, i) => (
            <Reveal key={s.h}>
              <section id={slugify(s.h)} className="scroll-mt-28 pb-8">
                <h2 className="text-2xl font-semibold text-navy-900">{i + 1}. {s.h}</h2>
                {s.p?.map((t, k) => <p key={k} className="mt-3 text-[1.02rem] leading-relaxed text-muted">{t}</p>)}
                {s.list && <ul className="mt-3 list-disc space-y-2 pl-6 text-[1.02rem] leading-relaxed text-muted marker:text-gold-500">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            </Reveal>
          ))}
          <div className="mt-6 rounded-2xl border border-gold-400/50 bg-white p-6">
            <h2 className="text-lg font-semibold text-navy-900">Related policies</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">{LEGAL.filter((x) => x.slug !== d.slug).map((x) => <li key={x.slug}><a href={`/${x.slug}`} className="inline-flex min-h-9 items-center font-semibold text-brand hover:underline">{x.short}</a></li>)}</ul>
          </div>
        </article>
      </div>
    </section>
  );
}
