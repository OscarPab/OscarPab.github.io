'use client';

import FinalNavbar from '../components/FinalNavbar';
import Hero from '../components/Hero';
import {
  SobreMi,
  Investigacion,
  Publicaciones,
  Ingenieria,
  Trayectoria,
  Habilidades,
  Contacto,
} from '../components/Sections';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <FinalNavbar />
      <Hero />
      <SobreMi />
      <Investigacion />
      <Publicaciones />
      <Ingenieria />
      <Trayectoria />
      <Habilidades />
      <Contacto />
    </div>
  );
}
