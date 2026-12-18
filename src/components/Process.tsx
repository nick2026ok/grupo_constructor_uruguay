const steps = [
  {
    number: '01',
    title: 'Nos escribís por WhatsApp',
    description:
      'Contanos brevemente tu idea, necesidad o enviános fotos del espacio que querés construir o reformar.',
  },
  {
    number: '02',
    title: 'Coordinamos visita y presupuesto',
    description:
      'Evaluamos el trabajo en el lugar o de forma remota y te enviamos un presupuesto claro y sin costo.',
  },
  {
    number: '03',
    title: 'Ejecutamos la obra',
    description:
      'Trabajamos con orden, seguridad y terminaciones prolijas, cumpliendo los plazos acordados.',
  },
];

export default function Process() {
  return (
    <section id="proceso" className="bg-white text-neutral-950 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-yellow-600 font-bold uppercase tracking-wider text-xs sm:text-sm">
            Cómo trabajamos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Tu proyecto en marcha en 3 pasos simples
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-zinc-100 rounded-xl p-8 border-t-4 border-yellow-400"
            >
              <span className="text-5xl font-black text-neutral-950/15 block mb-4 select-none">
                {step.number}
              </span>
              <h3 className="text-xl font-bold text-neutral-950 mb-3">
                {step.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}