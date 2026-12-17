import Icon from './ui/Icon';
import Orbs from './ui/Orbs';
import Reveal from './ui/Reveal';
import { INSURANCE_ROWS, SITE, type Plan } from '../../lib/data';

function Row({ items, reverse = false }: { items: Plan[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul className={`flex w-max gap-4 py-3 hover:[animation-play-state:paused] ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {loop.map((p, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex h-24 min-w-[12rem] items-center justify-center rounded-xl border border-navy-900/10 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,31,63,0.5)] transition duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_18px_40px_-18px_rgba(11,31,63,0.55)]"
          >
            {p.logo ? (
              <img src={p.logo} alt={`${p.name} logo`} title={p.name} width={212} height={126} loading="lazy" className="h-14 w-auto max-w-[11rem] object-contain" />
            ) : (
              <span className="flex items-center gap-2.5 whitespace-nowrap font-serif text-lg font-semibold text-navy-900">
                <Icon name="shield" className="h-5 w-5 text-gold-500" /> {p.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Insurance() {
  return (
    <section id="insurance" className="section bg-sand" aria-labelledby="insurance-title">
      <Orbs tone="light" />
      <div className="container-x relative text-center">
        <Reveal><p className="eyebrow text-brand">Insurance</p></Reveal>
        <Reveal delay={0.08}><h2 id="insurance-title" className="mx-auto max-w-3xl text-4xl font-semibold text-navy-900 md:text-5xl">Most Major <span className="italic text-brand">Insurance Plans Accepted</span></h2></Reveal>
        <Reveal delay={0.16}><p className="mx-auto mt-5 max-w-2xl text-lg text-muted">We work with a wide range of plans, including all Medicare products and all Maryland Medicaid plans. Our front desk is happy to help verify your coverage.</p></Reveal>
      </div>
      <div className="relative mt-12 space-y-2">
        <Row items={INSURANCE_ROWS[0]} />
        <Row items={INSURANCE_ROWS[1]} reverse />
      </div>
      <div className="container-x relative mt-12 text-center">
        <Reveal><a href={SITE.phoneHref} className="btn btn-ghost-navy"><Icon name="phone" className="h-4 w-4" /> Verify Your Plan: {SITE.phone}</a></Reveal>
      </div>
    </section>
  );
}
