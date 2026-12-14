const IMG = 'https://raw.githubusercontent.com/OscarPab/OscarPab.github.io/main/public/images/';

export const perfil = {
  nombre: 'Oscar Pablo',
  apellidos: 'Morales Zuñiga',
  titulo: 'Física Computacional · Full-Stack & Scientific Software Engineer',
  resumen:
    'Físico computacional en formación (FCFM-BUAP) y estudiante de Ingeniería en Sistemas Computacionales (UVEG). Combino rigor físico-matemático con software en producción: cómputo paralelo en C++17/MPI con datos del CERN, espectroscopía estelar en el navegador y plataformas web para instituciones y negocios.',
  ubicacion: 'Puebla, México',
  correo: 'oscaripingui@gmail.com',
  telefono: '+52 744 153 5937',
  telefonoHref: 'tel:+527441535937',
  enlaces: {
    github: 'https://github.com/OscarPab',
    linkedin: 'https://www.linkedin.com/in/oscarpab/',
    orcid: 'https://orcid.org/0009-0006-0860-2809',
    researchgate: 'https://www.researchgate.net/profile/Oscar-Pablo-Morales-Zuniga',
    liminalcoded: 'https://liminalcoded.com/',
  },
};

export const cifras = [
  { valor: '4', etiqueta: 'Publicaciones con DOI en Zenodo' },
  { valor: '6+', etiqueta: 'Plataformas web en producción' },
  { valor: '35+', etiqueta: 'Repositorios públicos en GitHub' },
  { valor: '2', etiqueta: 'Carreras universitarias en curso' },
];

export const investigacion = [
  {
    titulo: 'SIMEX-RACSO',
    version: 'v2.0.0',
    resumen:
      'Plataforma reproducible en un clúster MPI de bajo costo (Raspberry Pi) con 4 kernels paralelos. Valida la cinemática de eventos de dimuones del CMS Open Data (100,000 eventos reales de MuRun2010B) y genera eventos Monte Carlo con perfil de Voigt, con visualización 3D de momentos y benchmarks de escalamiento fuerte y débil. Coautor: Dr. Cristóbal Miguel García Jaimes.',
    destacado: 'Redujo 289 veces el error absoluto medio en la reconstrucción de la masa invariante. Ponencia en el LXIX Congreso Nacional de Física (SMF), Ensenada, octubre 2026.',
    tecnologias: ['C++17', 'MPI (MPICH)', 'Python', 'Raspberry Pi', 'CMS Open Data'],
    imagen: 'https://github.com/OscarPab/SIMEX-RACSO/raw/main/paper/figures/fig_cms_spectrum_residuals.png',
    doi: 'https://doi.org/10.5281/zenodo.24680631',
    demo: 'https://simex-racso.liminalcoded.com/',
    codigo: 'https://github.com/OscarPab/SIMEX-RACSO',
  },
  {
    titulo: 'StarSpectra',
    version: 'v2.2.0',
    resumen:
      'Plataforma PWA y biblioteca en TypeScript para espectroscopía estelar 1D: ajuste no lineal de cuerpo negro de Planck, velocimetría Doppler relativista, anchos equivalentes frente a NIST ASD y bandas TiO, lectura de FITS 1D, diagrama H-R, catálogo de 51 estrellas y consultas en vivo a SIMBAD y NASA Exoplanet Archive.',
    destacado: 'Validada con 16 pruebas automatizadas y 5 espectros del Telescopio Espacial Hubble (HST/STIS CALSPEC).',
    tecnologias: ['TypeScript', 'React', 'FITS', 'TAP/ADQL', 'Vitest', 'PWA'],
    imagen: 'https://github.com/OscarPab/STAR-DATA/raw/main/paper/figures/app_analyzer.png',
    doi: 'https://doi.org/10.5281/zenodo.24679593',
    demo: 'https://star-data.vercel.app/',
    codigo: 'https://github.com/OscarPab/STAR-DATA',
  },
  {
    titulo: 'Laboratorio Virtual de Electromagnetismo',
    resumen:
      'Simulaciones interactivas de electromagnetismo en unidades SI para la enseñanza universitaria en la FCFM-BUAP, con accesibilidad WCAG 2.1, audioclases y funcionamiento sin conexión como PWA.',
    tecnologias: ['React', 'Vite', 'Tailwind', 'PWA', 'Accesibilidad'],
    demo: 'https://simuladores-electromagnetismo.vercel.app/',
  },
  {
    titulo: 'Mapa de Calidad del Aire',
    resumen:
      'Mapa interactivo con celdas hexagonales para visualizar la calidad del aire en Puebla y Tlaxcala.',
    tecnologias: ['React', 'Visualización de datos', 'Mapas'],
    demo: 'https://monitoreo-particulas.vercel.app/',
  },
  {
    titulo: 'Analizador de Imágenes RGB',
    resumen:
      'Herramienta web para trazar una línea sobre una imagen y obtener el perfil de intensidad de los canales rojo, verde y azul, con suavizado y exportación a CSV.',
    tecnologias: ['React', 'Canvas API', 'Recharts'],
    demo: 'https://analizador-imagenes-rgb.vercel.app/',
    codigo: 'https://github.com/OscarPab/analizador-imagenes-rgb',
  },
  {
    titulo: 'Campo y Potencial Eléctrico',
    resumen: 'Simulación del campo y el potencial eléctrico de un par de cargas puntuales.',
    tecnologias: ['Python', 'Spyder', 'Anaconda'],
    imagen: IMG + 'cargas.png',
    codigo: 'https://github.com/OscarPab/Campo-y-Potencial-Electrico',
  },
  {
    titulo: 'Célula viva',
    resumen: 'Simulación de evolución celular en una cuadrícula.',
    tecnologias: ['Python', 'Spyder', 'Anaconda'],
    imagen: IMG + 'celula.png',
    codigo: 'https://github.com/OscarPab/Simulacion-de-Celulas',
  },
];

export const publicaciones = [
  {
    titulo: 'Introducción a LaTeX: Desde Cero hasta Avanzado (2.ª ed.)',
    tipo: 'Libro',
    resumen:
      'Manual de 306 páginas, 30 capítulos, 9 apéndices y 8 plantillas compilables, orientado a Física, Matemáticas e Ingeniería.',
    doi: 'https://doi.org/10.5281/zenodo.24674554',
  },
  {
    titulo: 'Introducción Matemática al Deep Learning (traducción al español)',
    tipo: 'Traducción',
    resumen:
      'Traducción en acceso abierto de 690 páginas, con 18 capítulos, 33 figuras y 45 scripts en Python/PyTorch, del libro de Jentzen, Kuckuck y von Wurstemberger (arXiv:2310.20360).',
    doi: 'https://doi.org/10.5281/zenodo.24678887',
    codigo: 'https://github.com/OscarPab/introduccion-matematica-deep-learning-es',
  },
  {
    titulo: 'El cáncer de mama: biología, detección y fronteras tecnológicas',
    tipo: 'Animación científica',
    resumen:
      'Cortometraje documental animado en 3D, renderizado por código con Three.js dentro de Remotion y con sonido sintetizado en Python.',
    codigo: 'https://github.com/OscarPab/animacion-cancer',
  },
];

export const ingenieria = [
  {
    titulo: 'LabFCFM — FCFM BUAP',
    tipo: 'Sistema institucional',
    resumen:
      'Sistema institucional en producción para la Facultad de Ciencias Físico Matemáticas: inventario, roles, solicitudes, préstamos y devoluciones de equipo de laboratorio, con MySQL en servidor.',
    imagen: 'https://liminalcoded.com/uploads/proyectos/thumbs/cliente-labfcfm-1280.webp',
    demo: 'https://www.fcfm.buap.mx/labfcfm/login',
  },
  {
    titulo: 'La Route 14',
    tipo: 'PWA y punto de venta',
    resumen:
      'PWA y punto de venta multisucursal para panadería y cafetería: roles (administración, ventas, pedidos), inventario de charolas, seguimiento de merma, menú digital, reservaciones y alertas por WhatsApp.',
    imagen: 'https://liminalcoded.com/uploads/proyectos/thumbs/cliente-laroute14-1280.webp',
    demo: 'https://laroute14.com/',
  },
  {
    titulo: 'Bisgato Repostería',
    tipo: 'E-commerce PWA',
    resumen:
      'Repostería que fundé y opero: tienda en línea instalable con carrito, cuentas de clientes, horarios de entrega, pago con Mercado Pago e integración con Uber Eats.',
    imagen: 'https://liminalcoded.com/uploads/proyectos/thumbs/cliente-bisgato-1280.webp',
    demo: 'https://bisgato.shop/',
  },
  {
    titulo: 'Aca Paradise',
    tipo: 'Turismo digital',
    resumen:
      'Plataforma de turismo digital que cofundé: venta en línea de experiencias en Barra de Coyuca, boletos digitales con QR, cotizador de yates y hoteles y pagos en línea.',
    imagen: 'https://liminalcoded.com/uploads/proyectos/thumbs/cliente-acaparadise-1280.webp',
    demo: 'https://acaparadise.com/',
  },
  {
    titulo: 'Román Valderrábano El Catador',
    tipo: 'Tienda y reservas',
    resumen:
      'Tienda de café de especialidad de Xicotepec, Puebla, con reservas de tours de catación, en formato PWA.',
    imagen: 'https://liminalcoded.com/uploads/proyectos/thumbs/cliente-catador-1280.webp',
    demo: 'https://romanvalderrabanoelcatador.com/',
  },
  {
    titulo: 'Herramientas LiminalCoded y AxoSchool',
    tipo: 'Productos propios',
    resumen:
      'Utilidades gratuitas que corren por completo en el navegador (Liminal QR, Liminal Studio, generador de aviso de privacidad), invitaciones web CelebraCoded y la plataforma educativa AxoSchool.',
    imagen: 'https://liminalcoded.com/assets/image-optimizer.webp',
    demo: 'https://liminalcoded.com/',
  },
];

export const otrosProyectos = [
  {
    titulo: 'Milina Salon',
    resumen: 'Landing page para salón de belleza.',
    imagen: IMG + 'milina-salon-preview.png',
    demo: 'https://oscarpab.github.io/milina-salon-landing-page/index.html',
    codigo: 'https://github.com/OscarPab/milina-salon-landing-page',
  },
  {
    titulo: 'Dental Core',
    resumen: 'Landing page para clínica dental con formulario de citas.',
    imagen: IMG + 'dental.png',
    demo: 'https://oscarpab.github.io/Dental-core/',
    codigo: 'https://github.com/OscarPab/Dental-core',
  },
  {
    titulo: 'Haircare',
    resumen: 'Landing page para salón con galería, precios y reservas.',
    imagen: IMG + 'haircare.png',
    demo: 'https://oscarpab.github.io/Haircare-/',
    codigo: 'https://github.com/OscarPab/Haircare-',
  },
  {
    titulo: 'Pato Place',
    resumen: 'Landing page para restaurante italiano con menú y reservas.',
    imagen: IMG + 'pato.png',
    demo: 'https://oscarpab.github.io/pato/',
    codigo: 'https://github.com/OscarPab/pato',
  },
  {
    titulo: 'El Taller del Abuelo',
    resumen: 'Videojuego 2D de plataformas con puzzles.',
    imagen: IMG + 'gato.png',
    demo: 'https://racsoarom.itch.io/el-taller-del-abuelo',
  },
  {
    titulo: 'Cafetería e-commerce',
    resumen: 'Tienda en línea para cafetería.',
    codigo: 'https://github.com/OscarPab/cafeteria-ecommerce',
  },
];

export const experiencia = [
  {
    titulo: 'Founder & Lead Developer',
    lugar: 'LiminalCoded',
    periodo: 'Agosto 2025 – Presente',
    descripcion:
      'Estudio de ingeniería de software: PWA, sistemas administrativos y de punto de venta, comercio electrónico y plataformas institucionales en producción. Pagos con Mercado Pago, alertas por WhatsApp y despliegue en Google Cloud, Vercel, Railway, Hostinger y VPS Linux.',
  },
  {
    titulo: 'Founder & Arquitecto de Plataforma',
    lugar: 'AxoSchool',
    periodo: 'Enero 2026 – Presente',
    descripcion:
      'Escuela virtual con plataforma propia y clases en línea: videojuego educativo con niveles, misiones y jefes, arena de exámenes, economía virtual y tutor inteligente 24/7.',
  },
  {
    titulo: 'Fundador',
    lugar: 'BisGato Repostería',
    periodo: '2025 – Presente',
    descripcion: 'Operación del negocio y desarrollo de su tienda en línea instalable.',
  },
  {
    titulo: 'Cofundador (tecnología y operación digital)',
    lugar: 'AcaParadise, Acapulco',
    periodo: '2025 – Presente',
    descripcion: 'Liderazgo tecnológico de la plataforma de turismo digital.',
  },
  {
    titulo: 'Desarrollador Full-Stack independiente',
    lugar: 'OscarDev',
    periodo: 'Febrero 2022 – Presente',
    descripcion:
      'Aplicaciones web a la medida, automatización y herramientas de análisis de datos para clientes locales y proyectos académicos.',
  },
  {
    titulo: 'Ponente',
    lugar: 'LXIX Congreso Nacional de Física (SMF), Ensenada',
    periodo: 'Octubre 2026',
    descripcion:
      '“Diseño de un clúster de bajo costo (Raspberry Pi) para la simulación distribuida de eventos de colisión”, División de Partículas y Campos. Miembro estudiantil de la SMF desde 2026.',
  },
  {
    titulo: 'Hackatones',
    lugar: 'NASA Space Apps, Major League Hacking, Jugos del Valle – Santa Clara',
    periodo: '2023 – 2026',
    descripcion:
      'NASA Space Apps Challenge, MLH Global Hack Week (AI/ML) y Hackathon Jugos del Valle – Santa Clara (febrero 2026).',
  },
  {
    titulo: 'Código abierto y divulgación',
    lugar: 'GitHub y BUAP',
    periodo: '2026',
    descripcion:
      'Colaboración en SimPEG-Choclo-Inversion (inversión geofísica en Python), observador en la Noche de las Estrellas 2026 (BUAP) y taller “Bosque Artificial: Investigación en la era de la IA”.',
  },
];

export const educacion = [
  {
    titulo: 'Licenciatura en Física',
    lugar: 'Facultad de Ciencias Físico Matemáticas, BUAP',
    periodo: 'Agosto 2023 – Presente',
    descripcion:
      'Física computacional, física de partículas con CMS Open Data, astrofísica observacional y espectral, electromagnetismo y métodos numéricos.',
  },
  {
    titulo: 'Ingeniería en Sistemas Computacionales',
    lugar: 'Universidad Virtual del Estado de Guanajuato (UVEG)',
    periodo: 'Octubre 2022 – Febrero 2027',
    descripcion: 'Arquitectura de software, bases de datos, ingeniería web, estructuras de datos, redes y nube.',
  },
  {
    titulo: 'Formación complementaria',
    lugar: 'Microsoft Learn, BYU-Pathway Worldwide y otras',
    periodo: 'Certificaciones',
    descripcion:
      'Computación cuántica con Azure Quantum y Q#; cursos de BYU-Pathway; certificaciones en Java, Spring Boot y Business Agility.',
  },
];

export const habilidades = [
  {
    grupo: 'Cómputo científico',
    items: ['C++17', 'MPI (MPICH)', 'Python', 'NumPy/SciPy', 'Monte Carlo', 'Clústeres Raspberry Pi', 'FITS', 'TAP/ADQL', 'Q# (básico)'],
  },
  {
    grupo: 'Desarrollo web',
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'PWA', 'Three.js', 'Remotion'],
  },
  {
    grupo: 'Backend y datos',
    items: ['Java', 'Spring Boot', 'SQL', 'MySQL', 'Mercado Pago', 'PyTorch'],
  },
  {
    grupo: 'Herramientas',
    items: ['Git y GitHub', 'VPS Linux', 'Vercel', 'Google Cloud', 'Railway', 'LaTeX', 'Vitest'],
  },
  {
    grupo: 'Idiomas',
    items: ['Español: nativo', 'Inglés: B2'],
  },
];
