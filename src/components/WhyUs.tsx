import { Clock, HardHat, MessageSquare, MapPin } from 'lucide-react';

const pillars = [
  {
    icon: Clock,
    title: 'Cumplimiento de plazos y presupuesto claro',
    description:
      'Detallamos costos y etapas antes de empezar, sin sorpresas ni gastos ocultos durante la obra.',
  },
  {
    icon: HardHat,
    title: 'Mano de obra prolija y supervisión constante',
    description:
      'Cuidamos el orden, la limpieza y cada detalle técnico para que el resultado final dure años.',
  },
  {
    icon: MessageSquare,
    title: 'Atención directa y asesoramiento técnico',
    description:
      'Hablás directamente con el equipo que ejecuta tu proyecto, resolviendo dudas en tiempo real.',
  },
  {
    icon: MapPin,
    title: 'Cobertura en Montevideo y zonas cercanas',
    description:
      'Nos trasladamos en todo Montevideo y Área Metropolitana para evaluar tu obra en el lugar.',
  },
];

export default function WhyUs() {
  return (
    <section id="nosotros" className="bg-neutral-900 py-20 sm:py-24 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-yellow-400 font-bold uppercase tracking-wider text-xs sm:text-sm">
            Por qué elegirnos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Construimos con respaldo y compromiso real
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-6"
              >
                <div className="w-11 h-11 rounded-lg bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}