'use client';

import dynamic from 'next/dynamic';
import { Github, Linkedin, Mail, MapPin, FileDown } from 'lucide-react';
import { perfil } from '../data/portfolio';

const SpaceBackground = dynamic(() => import('./SpaceBackground'), { ssr: false });

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Hero = () => (
  <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-70">
      <SpaceBackground />
    </div>
    <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950" />

    <div className="relative z-10 max-w-4xl px-6 text-center">
      <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-slate-300">
        <MapPin size={14} /> {perfil.ubicacion}
      </p>
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white">
        {perfil.nombre} <span className="text-sky-400">{perfil.apellidos}</span>
      </h1>
      <p className="mt-4 text-lg sm:text-2xl font-medium text-sky-200">{perfil.titulo}</p>
      <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300">{perfil.resumen}</p>

      <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
        <button
          onClick={() => scrollTo('investigacion')}
          className="rounded-xl bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Ver proyectos
        </button>
        <button
          onClick={() => scrollTo('contacto')}
          className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          Contactar
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-5 text-slate-300">
        <a href={perfil.enlaces.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white"><Github /></a>
        <a href={perfil.enlaces.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin /></a>
        <a href={`mailto:${perfil.correo}`} aria-label="Correo" className="hover:text-white"><Mail /></a>
        <a href={perfil.enlaces.orcid} target="_blank" rel="noopener noreferrer" aria-label="ORCID" className="font-bold text-sm leading-6 hover:text-white">ORCID</a>
      </div>
    </div>
  </section>
);

export default Hero;
