'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, BookMarked } from 'lucide-react';

export const Section = ({ id, eyebrow, title, intro, children, className = '' }) => (
  <section id={id} className={`py-20 md:py-28 scroll-mt-20 ${className}`}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-3xl"
      >
        {eyebrow && (
          <p className="text-sm font-semibold tracking-widest uppercase text-sky-400 mb-3">{eyebrow}</p>
        )}
        <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
        {intro && <p className="mt-4 text-lg text-slate-300">{intro}</p>}
      </motion.div>
      {children}
    </div>
  </section>
);

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.45, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const Tag = ({ children }) => (
  <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-200">
    {children}
  </span>
);

export const Pendiente = ({ children = 'por confirmar' }) => (
  <span className="ml-2 inline-block rounded border border-dashed border-amber-400/70 px-1.5 py-0.5 text-[11px] font-medium text-amber-300 align-middle">
    {children}
  </span>
);

export const LinkButton = ({ href, icon: Icon, children }) => {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-white transition-colors"
    >
      <Icon size={15} />
      {children}
    </a>
  );
};

export const ProjectLinks = ({ demo, codigo, doi }) => (
  <div className="flex flex-wrap gap-x-5 gap-y-2">
    <LinkButton href={demo} icon={ExternalLink}>Ver en vivo</LinkButton>
    <LinkButton href={codigo} icon={Github}>Código</LinkButton>
    <LinkButton href={doi} icon={BookMarked}>DOI</LinkButton>
  </div>
);

export const Card = ({ children, className = '' }) => (
  <div
    className={`h-full rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-sm shadow-lg shadow-black/20 transition hover:border-sky-400/40 hover:-translate-y-1 duration-300 ${className}`}
  >
    {children}
  </div>
);

export const CardImage = ({ src, alt }) => {
  if (!src) return null;
  return (
    <div className="aspect-[16/9] overflow-hidden rounded-t-2xl bg-slate-800">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top" />
    </div>
  );
};
