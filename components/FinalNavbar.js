'use client';

import { useState, useEffect } from 'react';
import { Home, User, Atom, Code2, Briefcase, BookOpen, Mail, Star } from 'lucide-react';

const FinalNavbar = () => {
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'sobre-mi', 'investigacion', 'publicaciones', 'ingenieria', 'experiencia', 'habilidades', 'contacto'];
      const scrollY = window.scrollY;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop - 100;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollY >= offsetTop && scrollY < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'inicio', icon: Home, label: 'Inicio' },
    { id: 'sobre-mi', icon: User, label: 'Sobre mí', desktopOnly: true },
    { id: 'investigacion', icon: Atom, label: 'Física', featured: true },
    { id: 'publicaciones', icon: BookOpen, label: 'Publicaciones', desktopOnly: true },
    { id: 'ingenieria', icon: Code2, label: 'Ingeniería' },
    { id: 'experiencia', icon: Briefcase, label: 'Trayectoria' },
    { id: 'habilidades', icon: Code2, label: 'Skills', desktopOnly: true },
    { id: 'contacto', icon: Mail, label: 'Contacto' }
  ];

  return (
    <>
      <nav className="hidden md:block fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-gray-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => scrollToSection('inicio')} className="text-xl font-bold text-white">Oscar<span className="text-sky-400">Pab</span></button>

            <div className="flex space-x-1 lg:space-x-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeSection === item.id
                      ? 'text-sky-300 bg-sky-900/30'
                      : 'text-gray-300 hover:text-sky-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-t border-gray-700/30 p-2">
        <div className="flex justify-around items-center">
          {navItems.filter((item) => !item.desktopOnly).map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex flex-col items-center p-1 rounded-lg transition-colors min-w-[50px] ${
                activeSection === item.id
                  ? 'text-sky-300 bg-sky-900/30'
                  : 'text-gray-300 hover:text-sky-300'
              } ${item.featured ? 'relative -top-1 bg-sky-600 text-white px-2' : ''}`}
            >
              {item.featured && (
                <Star size={10} className="absolute -top-1 -right-1 text-yellow-400 fill-current" />
              )}

              <item.icon size={18} />
              <span className="text-[9px] mt-1">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default FinalNavbar;
