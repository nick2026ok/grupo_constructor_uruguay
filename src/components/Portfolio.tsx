import { useEffect, useState } from 'react';

type Category = 'Todos' | 'Reformas' | 'Eléctrica' | 'Módulos y galpones';

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<Category, 'Todos'>;
  location: string;
  summary: string;
  scope: string[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  isArchive?: boolean;
}

const WHATSAPP_NUMBER = '59896739576'; // Reemplazar por el número real de WhatsApp (ej: 59899123456)

const CATEGORIES: Category[] = [
  'Todos',
  'Reformas',
  'Eléctrica',
  'Módulos y galpones',
];

const PROJECTS: ProjectItem[] = [
  {
    id: 'modulo-habitacional-etapas',
    title: 'Módulo habitacional 6×4 m en estructura de hierro',
    category: 'Módulos y galpones',
    location: 'Todo el país · Modalidad por etapas',
    summary:
      'Construcción in situ sobre dados y contrapiso de hormigón con estructura metálica, cerramiento en chapa trapezoidal y aislación térmica.',
    scope: [
      'Replanteo, excavación y dados de hormigón armado',
      'Estructura principal en perfiles de hierro con tratamiento anticorrosivo',
      'Cerramiento exterior en chapa trapezoidal y aislación con lana de vidrio / espuma plas',
      'Ejecución por 4 etapas con materiales adquiridos directo en barraca',
    ],
    images: [
      {
        src: '/portfolio/modulo-6x4-render.jpg',
        alt: 'Render arquitectónico de módulo habitacional 6x4 metros terminado',
        caption: 'Vista exterior de referencia del módulo 6×4 m terminado.',
      },
      
    ],
  },
  {
    id: 'galpon-doble-compartimento',
    title: 'Galpón estructural doble compartimento',
    category: 'Módulos y galpones',
    location: 'Uruguay · Ejecución in situ',
    summary:
      'Galpón metálico de gran porte equivalente a 40 pies, dividido en dos áreas operativas con platea reforzada y cubierta trapezoidal.',
    scope: [
      'Pozos base de hormigón para anclaje de columnas',
      'Contrapiso de hormigón con malla electrosoldada',
      'Armado de pórticos metálicos y correas de techo',
      'Colocación de chapa trapezoidal, zinguería y división interior',
    ],
    images: [
      {
        src: '/portfolio/galpon-doble-fachada.jpg',
        alt: 'Fachada terminada de galpón metálico en chapa trapezoidal',
        caption: 'Cerramiento exterior terminado en chapa trapezoidal.',
      },
      
    ],
  },
  {
    id: 'revestimiento-piedra-natural',
    title: 'Revestimiento en piedra natural y terminaciones',
    category: 'Reformas',
    location: 'Uruguay · Registro de terminaciones previas',
    summary:
      'Renovación de fachadas y muros interiores con aplicación de piedra natural, nivelación de sustrato y sellado de protección.',
    scope: [
      'Preparación, limpieza y nivelación de superficie existente',
      'Colocación de revestimiento en piedra natural con alineación cuidada',
      'Tomado de juntas y sellado hidrófugo de terminación',
    ],
    images: [
      {
        src: '/portfolio/reforma-piedra-natural.jpg',
        alt: 'Muro terminado con revestimiento en piedra natural',
        caption: 'Terminación final en piedra natural (imagen de archivo).',
      },
    ],
    isArchive: true,
  },
  {
    id: 'instalacion-electrica-obra',
    title: 'Canalización y tableros para obra nueva y reforma',
    category: 'Eléctrica',
    location: 'Montevideo y todo el país',
    summary:
      'Tendido eléctrico prolijo, canalizaciones embutidas o a la vista y armado de tableros de distribución listos para inspección.',
    scope: [
      'Replanteo de circuitos, tomas e iluminación según uso del espacio',
      'Canalización y cableado normado para interiores y exteriores',
      'Armado y rotulado de tablero con protecciones térmicas y diferenciales',
    ],
    images: [
      {
        src: '/portfolio/electrica-tablero.jpg',
        alt: 'Tablero eléctrico prolijo con protecciones y rotulado',
        caption: 'Detalle de tablero general armado y rotulado.',
      },
    ],
  },
];

function buildWhatsAppUrl(projectTitle: string) {
  const message = `Hola Grupo Constructor Uruguay, estuve viendo "${projectTitle}" en la web y quiero consultar por un presupuesto similar.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      } else if (event.key === 'ArrowRight' && selectedProject.images.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % selectedProject.images.length);
      } else if (event.key === 'ArrowLeft' && selectedProject.images.length > 1) {
        setActiveImageIndex(
          (prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  function openProject(project: ProjectItem) {
    setSelectedProject(project);
    setActiveImageIndex(0);
  }

  return (
    <section
      id="nuestros-trabajos"
      className="border-t border-neutral-200 bg-[#f5f6f8] px-5 py-20 text-[#0d0e11]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-[0.16em] text-[#eab308] uppercase">
            Portafolio / Obras reales
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0d0e11] sm:text-4xl">
            Trabajos ejecutados con criterio técnico
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Reformas integrales, instalaciones eléctricas y módulos o galpones
            en estructura metálica ejecutados por etapas en todo el país.
          </p>
        </div>

        {/* Filtros */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar trabajos por categoría"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-md border px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'border-[#f5b800] bg-[#f5b800] text-[#0d0e11]'
                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-[#0d0e11] hover:text-[#0d0e11]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grilla de tarjetas o estado vacío */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-neutral-300 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#0d0e11]">
              Aún no hay trabajos publicados en esta categoría.
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Estamos sumando nuevas entregas con registro fotográfico completo.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('Todos')}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#eab308] hover:text-[#0d0e11]"
            >
              Ver todos los trabajos <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition hover:border-neutral-300 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141518]">
                  <img
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#0d0e11]/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#f5b800] uppercase">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-neutral-500">
                    {project.location}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#0d0e11]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0d0e11] transition hover:text-[#eab308]"
                    >
                      Ver detalle{' '}
                      <span
                        aria-hidden="true"
                        className="text-[#eab308] transition group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal / Lightbox */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0e11]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-neutral-800 bg-[#141518] text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Barra superior */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-800 px-6 py-4">
              <div>
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#f5b800] uppercase">
                  {selectedProject.category} · {selectedProject.location}
                </span>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle"
                className="rounded-md border border-neutral-700 px-2.5 py-1 text-sm text-neutral-300 transition hover:border-[#f5b800] hover:text-[#f5b800]"
              >
                ✕
              </button>
            </div>

            {/* Galería */}
            <div className="bg-[#0d0e11]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={selectedProject.images[activeImageIndex].src}
                  alt={selectedProject.images[activeImageIndex].alt}
                  className="h-full w-full object-cover"
                />
                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex(
                          (prev) =>
                            (prev - 1 + selectedProject.images.length) %
                            selectedProject.images.length
                        )
                      }
                      aria-label="Imagen anterior"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-[#0d0e11]/80 px-3 py-2 text-sm text-white transition hover:bg-[#f5b800] hover:text-[#0d0e11]"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex(
                          (prev) => (prev + 1) % selectedProject.images.length
                        )
                      }
                      aria-label="Imagen siguiente"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-[#0d0e11]/80 px-3 py-2 text-sm text-white transition hover:bg-[#f5b800] hover:text-[#0d0e11]"
                    >
                      →
                    </button>
                  </>
                )}
              </div>
              <p className="border-t border-neutral-800 px-6 py-2.5 text-xs text-neutral-400">
                {selectedProject.images[activeImageIndex].caption}
              </p>
            </div>

            {/* Alcance y CTA */}
            <div className="p-6">
              <p className="text-sm leading-relaxed text-neutral-300">
                {selectedProject.summary}
              </p>

              <h4 className="mt-5 text-xs font-bold tracking-[0.14em] text-[#f5b800] uppercase">
                Alcance de obra
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300">
                {selectedProject.scope.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5b800]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(selectedProject.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-[#f5b800] px-5 py-3 text-sm font-bold text-[#0d0e11] transition hover:bg-[#eab308]"
                >
                  Consultar por este trabajo en WhatsApp →
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-md border border-neutral-700 px-4 py-3 text-sm font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
                >
                  Cerrar
                </button>
              </div>

              <p className="mt-5 border-t border-neutral-800 pt-4 text-xs leading-relaxed text-neutral-500">
                Nota: Las imágenes de archivo corresponden a terminaciones
                previas (como revestimientos en piedra natural). Las nuevas
                entregas se suman progresivamente con registro fotográfico
                completo.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
