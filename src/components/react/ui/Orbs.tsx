import { motion, useReducedMotion } from 'framer-motion';

const SETS = {
  dark: ['bg-gold-400/25 -left-24 top-10 h-96 w-96', 'bg-brand/50 right-0 top-1/3 h-[28rem] w-[28rem]', 'bg-gold-300/15 left-1/3 -bottom-24 h-80 w-80'],
  light: ['bg-gold-300/35 -left-20 top-0 h-80 w-80', 'bg-brand/15 right-0 top-1/2 h-96 w-96', 'bg-gold-400/20 left-1/2 -bottom-20 h-72 w-72'],
};

export default function Orbs({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SETS[tone].map((cls, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${cls}`}
          animate={reduce ? undefined : { x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.18, 0.94, 1] }}
          transition={{ duration: 16 + i * 5, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
