import {
  Hammer,
  Building2,
  ShieldCheck,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';

const services = [
  {
    title: 'Obras y Reformas Integrales',
    description:
      'Renovación completa de baños, cocinas, locales comerciales y ampliaciones pensadas para aprovechar cada metro cuadrado.',
    icon: Hammer,
    whatsappMsg:
      'Hola, quiero consultar por Obras y Reformas Integrales con Grupo Constructor Uruguay',
  },
  {
    title: 'Construcción en Isopanel y Estructuras Metálicas',
    description:
      'Montaje rápido, aislado y durable. Entreplantas, techos, cerramientos, galpones y viviendas en estructura de acero.',
    icon: Building2,
    whatsappMsg:
      'Hola, quiero consultar por Construcción en Isopanel y Estructuras Metálicas',
  },
  {
    title: 'Albañilería, Techos e Impermeabilizaciones',
    description:
      'Trabajos en muros, plateas, colocación de membranas, reparación de filtraciones y cubiertas con materiales de primera.',
    icon: ShieldCheck,
    whatsappMsg:
      'Hola, quiero consultar por Albañilería, Techos e Impermeabilizaciones',
  },
  {
    title: 'Mantenimiento Edilicio y Terminaciones',
    description:
      'Pintura, revestimientos, yeso, sanitaria, electricidad y mantenimiento preventivo para hogares, edificios y empresas.',
    icon: Wrench,
    whatsappMsg:
      'Hola, quiero consultar por Mantenimiento Edilicio y Terminaciones',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-zinc-100 text-neutral-950 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-yellow-600 font-bold uppercase tracking-wider text-xs sm:text-sm">
            Nuestros Servicios
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Trabajos sólidos, desde la estructura hasta la última terminación
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            const waUrl = `https://wa.me/59896739576?text=${encodeURIComponent(
              service.whatsappMsg
            )}`;

            return (
              <article
                key={service.title}
                className="bg-white border border-zinc-200 hover:border-yellow-500 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-neutral-950 text-yellow-400 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-950 hover:text-yellow-600 transition-colors w-fit"
                >
                  Consultar por este servicio
                  <ArrowUpRight className="w-4 h-4 text-yellow-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}