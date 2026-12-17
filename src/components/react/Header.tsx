import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './ui/Icon';
import { NAV, SERVICE_MENU, SITE } from '../../lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobSvc, setMobSvc] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openMega = () => { clearTimeout(timer.current); setMega(true); };
  const closeMega = (delay = 160) => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(false), delay); };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMega(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="hidden bg-navy-950 text-[0.78rem] text-white/85 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <p className="flex items-center gap-2">
            <Icon name="pin" className="h-4 w-4 text-gold-400" />
            Serving Cecil, Kent &amp; Queen Anne&rsquo;s Counties &middot; Cecilton &amp; Elkton, Maryland
          </p>
          <a href={SITE.phoneHref} className="flex items-center gap-2 font-semibold tracking-wide text-white hover:text-gold-300">
            <Icon name="phone" className="h-4 w-4 text-gold-400" /> {SITE.phone}
          </a>
        </div>
      </div>

      {/* Main bar */}
      <div onMouseLeave={() => closeMega()} className={`relative border-b border-navy-900/10 bg-ivory/95 backdrop-blur-md transition-shadow duration-300 ${scrolled ? 'shadow-[0_12px_40px_-18px_rgba(11,31,63,0.35)]' : ''}`}>
        <div className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-[4.25rem]' : 'h-20'}`}>
          <a href="/" aria-label="Chesapeake Wellness Center home" className="shrink-0">
            <img src="/images/logo.webp" alt="Chesapeake Wellness Center" width={1221} height={248} className={`w-auto transition-all duration-300 ${scrolled ? 'h-9' : 'h-11'}`} />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((l) => l.label === 'Services' ? (
              <button
                key={l.href}
                type="button"
                aria-expanded={mega}
                aria-controls="mega-services"
                onMouseEnter={openMega}
                onFocus={openMega}
                onClick={() => (mega ? setMega(false) : openMega())}
                className="group relative flex items-center gap-1 px-3.5 py-2 text-[0.92rem] font-semibold text-navy-900"
              >
                {l.label}
                <Icon name="chevR" className={`h-4 w-4 transition-transform duration-300 ${mega ? 'rotate-90' : ''}`} />
                <span className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left bg-gold-500 transition-transform duration-300 ${mega ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
            ) : (
              <a key={l.href} href={l.href} onMouseEnter={() => closeMega(0)} className="group relative px-3.5 py-2 text-[0.92rem] font-semibold text-navy-900">
                {l.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-gold-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={SITE.bookHref} className="btn btn-gold hidden sm:inline-flex">Book Appointment</a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-md border border-navy-900/20 text-navy-900 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Services mega menu (desktop) */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-services"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              onMouseEnter={openMega}
              className="absolute inset-x-0 top-full hidden border-t-2 border-gold-400 bg-ivory shadow-[0_30px_60px_-20px_rgba(11,31,63,0.45)] lg:block"
            >
              <div className="container-x grid grid-cols-[repeat(4,minmax(0,1fr))_16rem] gap-7 py-9">
                {SERVICE_MENU.map((g) => (
                  <div key={g.title}>
                    <a href={`/services/category/${g.slug}`} onClick={() => setMega(false)} className="group/h flex h-14 items-center gap-2.5 whitespace-nowrap border-b border-navy-900/10 pb-3 font-serif text-[1.05rem] font-semibold text-navy-900 transition-colors hover:text-brand">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-900 text-gold-300"><Icon name={g.icon} className="h-4 w-4" /></span>
                      {g.title}
                    </a>
                    <ul className="mt-3">
                      {g.items.map((it) => (
                        <li key={it.label}>
                          <a href={it.href} onClick={() => setMega(false)} className="group flex min-h-9 items-center gap-2 whitespace-nowrap rounded-md px-1 text-[0.92rem] text-ink/85 transition-all hover:translate-x-1 hover:text-brand">
                            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400 transition-transform duration-300 group-hover:scale-150" />
                            {it.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <a href="/services" onClick={() => setMega(false)} className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl border border-gold-400/50 p-5 text-white">
                  <img src="/images/service-family.webp" alt="" width={600} height={600} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/10" />
                  <p className="eyebrow text-gold-300">All Services</p>
                  <p className="mt-1 font-serif text-xl leading-snug">Not sure what you need?</p>
                  <p className="mt-1 text-sm text-white/80">Browse everything we offer, or call {SITE.phone}.</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">See All Services <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-navy-900/10 bg-ivory lg:hidden"
            >
              <ul className="container-x flex flex-col py-3">
                {NAV.map((l) => l.label === 'Services' ? (
                  <li key={l.href} className="border-b border-navy-900/10">
                    <button
                      type="button"
                      aria-expanded={mobSvc}
                      aria-controls="mobile-services"
                      onClick={() => setMobSvc((v) => !v)}
                      className="flex min-h-12 w-full items-center justify-between text-base font-semibold text-navy-900"
                    >
                      Services
                      <Icon name="chevR" className={`h-5 w-5 transition-transform duration-300 ${mobSvc ? 'rotate-90' : ''}`} />
                    </button>
                    {mobSvc && (
                      <div id="mobile-services" className="pb-3">
                        {SERVICE_MENU.map((g) => (
                          <div key={g.title} className="mb-3">
                            <p className="eyebrow mb-1">{g.title}</p>
                            <ul>
                              {g.items.map((it) => (
                                <li key={it.label}>
                                  <a href={it.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2 pl-2 text-[0.95rem] text-ink/85">
                                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-400" /> {it.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <a href="/services" onClick={() => setOpen(false)} className="btn btn-ghost-navy w-full">See All Services</a>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={l.href}>
                    <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-navy-900/10 text-base font-semibold text-navy-900">
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="flex flex-col gap-3 py-4">
                  <a href={SITE.phoneHref} className="btn btn-ghost-navy">Call {SITE.phone}</a>
                  <a href={SITE.bookHref} onClick={() => setOpen(false)} className="btn btn-gold">Book Appointment</a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
