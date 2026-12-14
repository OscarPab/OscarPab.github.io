'use client';

import { Atom, Code2, BookOpen, Briefcase, GraduationCap, Mail, Phone, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Section, Reveal, Tag, Pendiente, ProjectLinks, Card, CardImage } from './ui';
import {
  perfil,
  cifras,
  investigacion,
  publicaciones,
  ingenieria,
  otrosProyectos,
  experiencia,
  educacion,
  habilidades,
} from '../data/portfolio';

export const SobreMi = () => (
  <Section id="sobre-mi" eyebrow="Sobre mí" title="Entre la física y el software">
    <div className="grid gap-10 lg:grid-cols-5">
      <Reveal className="lg:col-span-3 space-y-5 text-lg text-slate-300">
        <p>
          Estudio la <span className="text-white font-semibold">Licenciatura en Física</span> en la FCFM de la BUAP y la{' '}
          <span className="text-white font-semibold">Ingeniería en Sistemas Computacionales</span> en la UVEG. Esa doble
          formación me permite llevar un problema desde el modelo físico hasta un producto que la gente usa.
        </p>
        <p>
          En física computacional desarrollo herramientas reproducibles y abiertas: simulación Monte Carlo en clústeres MPI
          con datos reales del CERN, análisis de espectros estelares en el navegador y laboratorios virtuales para la
          enseñanza. Varias tienen DOI en Zenodo y una se presentó en el Congreso Nacional de Física.
        </p>
        <p>
          En ingeniería dirijo <span className="text-white font-semibold">LiminalCoded</span>, donde diseño y mantengo
          plataformas en producción: un sistema institucional para la FCFM, tiendas en línea con pagos, PWA y puntos de
          venta para negocios reales.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-2 grid grid-cols-2 gap-4 content-start">
        {cifras.map((c) => (
          <div key={c.etiqueta} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-3xl font-bold text-sky-400">{c.valor}</p>
            <p className="mt-1 text-sm text-slate-300">{c.etiqueta}</p>
          </div>
        ))}
      </Reveal>
    </div>
  </Section>
);

const ProyectoCard = ({ p, i }) => (
  <Reveal delay={(i % 3) * 0.08}>
    <Card className="flex flex-col">
      <CardImage src={p.imagen} alt={p.titulo} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-white">
          {p.titulo}
          {p.version && <span className="ml-2 text-sm font-medium text-slate-400">{p.version}</span>}
        </h3>
        {p.tipo && <p className="mt-1 text-sm text-sky-300">{p.tipo}</p>}
        <p className="mt-3 text-slate-300">{p.resumen}</p>
        {p.destacado && (
          <p className="mt-3 rounded-lg border-l-2 border-sky-400 bg-sky-500/5 px-3 py-2 text-sm text-sky-100">
            {p.destacado}
          </p>
        )}
        {p.tecnologias && (
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tecnologias.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
        <div className="mt-auto pt-5">
          <ProjectLinks demo={p.demo} codigo={p.codigo} doi={p.doi} />
        </div>
      </div>
    </Card>
  </Reveal>
);

export const Investigacion = () => {
  const [principal, ...resto] = investigacion;
  const destacados = [principal, resto[0]];
  const demas = resto.slice(1);
  return (
    <Section
      id="investigacion"
      eyebrow="Física computacional"
      title="Investigación y software científico"
      intro="Herramientas abiertas y reproducibles, validadas con datos reales."
      className="bg-slate-950"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {destacados.map((p, i) => (
          <ProyectoCard key={p.titulo} p={p} i={i} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {demas.map((p, i) => (
          <ProyectoCard key={p.titulo} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
};

export const Publicaciones = () => (
  <Section
    id="publicaciones"
    eyebrow="Ciencia abierta"
    title="Libros, traducciones y divulgación"
    intro="Material académico en acceso abierto, escrito en LaTeX."
  >
    <div className="grid gap-6 md:grid-cols-3">
      {publicaciones.map((p, i) => (
        <Reveal key={p.titulo} delay={i * 0.08}>
          <Card className="flex flex-col p-6">
            <div className="flex items-center gap-2 text-sm text-sky-300">
              <BookOpen size={16} /> {p.tipo}
            </div>
            <h3 className="mt-3 text-lg font-bold text-white">{p.titulo}</h3>
            <p className="mt-3 text-slate-300">{p.resumen}</p>
            <div className="mt-auto pt-5">
              <ProjectLinks codigo={p.codigo} doi={p.doi} />
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  </Section>
);

export const Ingenieria = () => (
  <Section
    id="ingenieria"
    eyebrow="Ingeniería de software · LiminalCoded"
    title="Plataformas en producción"
    intro="Sistemas que usan clientes y usuarios reales todos los días."
    className="bg-slate-950"
  >
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {ingenieria.map((p, i) => (
        <ProyectoCard key={p.titulo} p={p} i={i} />
      ))}
    </div>
    <h3 className="mt-16 mb-6 text-2xl font-bold text-white">Proyectos anteriores</h3>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {otrosProyectos.map((p, i) => (
        <Reveal key={p.titulo} delay={(i % 3) * 0.06}>
          <Card className="flex gap-4 p-4">
            {p.imagen && (
              <img src={p.imagen} alt={p.titulo} loading="lazy" className="h-20 w-28 flex-none rounded-lg object-cover object-top" />
            )}
            <div className="min-w-0">
              <h4 className="font-semibold text-white">{p.titulo}</h4>
              <p className="text-sm text-slate-400">{p.resumen}</p>
              <div className="mt-2">
                <ProjectLinks demo={p.demo} codigo={p.codigo} />
              </div>
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  </Section>
);

const Linea = ({ items, icon: Icon }) => (
  <ol className="relative border-l border-white/15 ml-3 space-y-8">
    {items.map((e, i) => (
      <Reveal key={e.titulo + e.lugar} delay={i * 0.06}>
        <li className="ml-8">
          <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/15 ring-4 ring-slate-950">
            <Icon size={16} className="text-sky-300" />
          </span>
          <h4 className="text-lg font-bold text-white">{e.titulo}</h4>
          <p className="text-sky-300">{e.lugar}</p>
          <p className="text-sm text-slate-400">
            {e.periodo}
            {e.pendiente && <Pendiente />}
          </p>
          <p className="mt-2 text-slate-300">{e.descripcion}</p>
        </li>
      </Reveal>
    ))}
  </ol>
);

export const Trayectoria = () => (
  <Section id="experiencia" eyebrow="Trayectoria" title="Experiencia y educación">
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <h3 className="mb-8 flex items-center gap-2 text-xl font-bold text-white">
          <Briefcase size={20} className="text-sky-400" /> Experiencia
        </h3>
        <Linea items={experiencia} icon={Briefcase} />
      </div>
      <div>
        <h3 className="mb-8 flex items-center gap-2 text-xl font-bold text-white">
          <GraduationCap size={20} className="text-sky-400" /> Educación
        </h3>
        <Linea items={educacion} icon={GraduationCap} />
      </div>
    </div>
  </Section>
);

const iconosGrupo = [Atom, Code2, Code2, Code2, BookOpen];

export const Habilidades = () => (
  <Section id="habilidades" eyebrow="Stack" title="Habilidades" className="bg-slate-950">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {habilidades.map((h, i) => {
        const Icon = iconosGrupo[i] || Code2;
        return (
          <Reveal key={h.grupo} delay={(i % 3) * 0.06}>
            <Card className="p-6">
              <h3 className="flex items-center gap-2 font-bold text-white">
                <Icon size={18} className="text-sky-400" /> {h.grupo}
                {h.pendiente && <Pendiente />}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {h.items.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Card>
          </Reveal>
        );
      })}
    </div>
  </Section>
);

const ContactoItem = ({ href, icon: Icon, label, value, external }) => (
  <a
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-sky-400/50"
  >
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-sky-500/15">
      <Icon size={20} className="text-sky-300" />
    </span>
    <span className="min-w-0">
      <span className="block text-sm text-slate-400">{label}</span>
      <span className="block truncate font-medium text-white">{value}</span>
    </span>
  </a>
);

export const Contacto = () => (
  <Section
    id="contacto"
    eyebrow="Contacto"
    title="Hablemos"
    intro="Busco oportunidades en desarrollo de software y cómputo científico. Escríbeme y te respondo pronto."
  >
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ContactoItem href={`mailto:${perfil.correo}`} icon={Mail} label="Correo" value={perfil.correo} />
      <ContactoItem href={perfil.telefonoHref} icon={Phone} label="Teléfono" value={perfil.telefono} />
      <ContactoItem href={perfil.enlaces.linkedin} icon={Linkedin} label="LinkedIn" value="in/oscarpab" external />
      <ContactoItem href={perfil.enlaces.github} icon={Github} label="GitHub" value="OscarPab" external />
      <ContactoItem href={perfil.enlaces.orcid} icon={ExternalLink} label="ORCID" value="0009-0006-0860-2809" external />
      <ContactoItem href={perfil.enlaces.researchgate} icon={ExternalLink} label="ResearchGate" value="Publicaciones" external />
    </div>
    <p className="mt-16 text-center text-sm text-slate-500">
      © 2026 Oscar Pablo Morales Zuñiga ·{' '}
      <a href={perfil.enlaces.liminalcoded} target="_blank" rel="noopener noreferrer" className="hover:text-sky-300">
        LiminalCoded
      </a>
    </p>
  </Section>
);
