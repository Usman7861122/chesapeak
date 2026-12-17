import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type Consent = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean };
const KEY = 'cwc-consent-v1';
const MAX_AGE_DAYS = 365;

const CATS: { id: 'necessary' | 'preferences' | 'analytics' | 'marketing'; title: string; text: string }[] = [
  { id: 'necessary', title: 'Necessary', text: 'Keep the site working and remember your cookie choice. These are always on.' },
  { id: 'preferences', title: 'Preferences', text: 'Remember settings that make the site easier for you to use.' },
  { id: 'analytics', title: 'Analytics', text: 'Help us understand how the site is used so we can improve it. Data is combined and not used to name you.' },
  { id: 'marketing', title: 'Marketing', text: 'Help us measure and show relevant information about our services.' },
];

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (!v?.ts || Date.now() - v.ts > MAX_AGE_DAYS * 864e5) return null;
    return { necessary: true, preferences: !!v.preferences, analytics: !!v.analytics, marketing: !!v.marketing };
  } catch { return null; }
}

function save(c: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...c, ts: Date.now() })); } catch { /* storage may be blocked */ }
  try { document.cookie = `cwc_consent=${c.preferences ? 'p' : ''}${c.analytics ? 'a' : ''}${c.marketing ? 'm' : ''}n; max-age=${MAX_AGE_DAYS * 86400}; path=/; SameSite=Lax`; } catch { /* ignore */ }
  window.dispatchEvent(new CustomEvent('cwc:consent', { detail: c }));
}

function Toggle({ on, locked, onChange, label }: { on: boolean; locked?: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={locked} onClick={() => onChange(!on)}
      className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${on ? 'border-gold-500 bg-gold-500' : 'border-navy-900/30 bg-navy-900/15'} ${locked ? 'cursor-not-allowed opacity-60' : ''}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-6' : 'left-0.5'}`} />
    </button>
  );
}

export default function CookieBanner() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [modal, setModal] = useState(false);
  const [c, setC] = useState<Consent>({ necessary: true, preferences: false, analytics: false, marketing: false });
  const dialogRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = read();
    if (saved) { setC(saved); window.dispatchEvent(new CustomEvent('cwc:consent', { detail: saved })); } else setBanner(true);
    setReady(true);
    const open = () => { opener.current = document.activeElement as HTMLElement; const s = read(); if (s) setC(s); setBanner(false); setModal(true); };
    window.addEventListener('cwc:open-cookies', open);
    return () => window.removeEventListener('cwc:open-cookies', open);
  }, []);

  const finish = useCallback((next: Consent) => {
    setC(next); save(next); setBanner(false); setModal(false);
    setTimeout(() => opener.current?.focus?.(), 50);
  }, []);

  useEffect(() => {
    if (!modal) return;
    const el = dialogRef.current;
    el?.querySelector<HTMLElement>('button, a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setModal(false); if (!read()) setBanner(true); }
      if (e.key === 'Tab' && el) {
        const f = el.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [modal]);

  if (!ready) return null;
  const all: Consent = { necessary: true, preferences: true, analytics: true, marketing: true };
  const none: Consent = { necessary: true, preferences: false, analytics: false, marketing: false };

  return (
    <>
      <AnimatePresence>
        {banner && (
          <motion.section role="region" aria-label="Cookie consent" initial={reduce ? false : { y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={reduce ? undefined : { y: 40, opacity: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }}
            className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-4xl rounded-2xl border border-gold-400/60 bg-navy-950 p-5 text-white shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="flex-1">
                <h2 className="font-serif text-lg font-semibold">We value your privacy</h2>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-white/80">We use necessary cookies to keep this site working. With your permission we would also like to use cookies to remember your settings and understand how the site is used. You choose. Read our <a href="/cookie-policy" className="font-semibold text-gold-300 underline">Cookie Policy</a>.</p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
                <button type="button" onClick={() => finish(all)} className="btn btn-gold !min-h-11 !px-5">Accept all</button>
                <button type="button" onClick={() => finish(none)} className="btn btn-ghost-light !min-h-11 !px-5">Reject non-essential</button>
                <button type="button" onClick={() => { opener.current = document.activeElement as HTMLElement; setModal(true); }} className="inline-flex min-h-11 items-center justify-center px-3 text-sm font-semibold text-gold-300 underline underline-offset-4">Customize</button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modal && (
          <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-navy-950/70 p-4 backdrop-blur-sm" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) { setModal(false); if (!read()) setBanner(true); } }}>
            <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="ck-title" initial={reduce ? false : { y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={reduce ? undefined : { y: 24, scale: 0.97 }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-gold-400/60 bg-white p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div><h2 id="ck-title" className="font-serif text-2xl font-semibold text-navy-900">Cookie settings</h2><p className="mt-1.5 text-[0.93rem] text-navy-900/70">Choose which cookies you are happy for us to use. You can change this at any time.</p></div>
                <button type="button" aria-label="Close cookie settings" onClick={() => { setModal(false); if (!read()) setBanner(true); }} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-navy-900 hover:bg-navy-900/10">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </div>
              <ul className="mt-6 space-y-4">
                {CATS.map((k) => (
                  <li key={k.id} className="flex items-start justify-between gap-4 rounded-xl border border-navy-900/10 p-4">
                    <div><p className="font-semibold text-navy-900">{k.title}{k.id === 'necessary' && <span className="ml-2 text-[0.7rem] font-semibold uppercase tracking-wider text-brand">Always on</span>}</p><p className="mt-1 text-[0.88rem] leading-relaxed text-navy-900/70">{k.text}</p></div>
                    <Toggle label={`${k.title} cookies`} on={c[k.id]} locked={k.id === 'necessary'} onChange={(v) => setC({ ...c, [k.id]: v } as Consent)} />
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => finish(c)} className="btn btn-gold flex-1">Save my choices</button>
                <button type="button" onClick={() => finish(all)} className="btn btn-ghost-navy flex-1">Accept all</button>
                <button type="button" onClick={() => finish(none)} className="btn btn-ghost-navy flex-1">Reject all</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
