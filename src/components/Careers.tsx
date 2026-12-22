const CAREER_EMAIL = 'grupoconstructor@hotmail.com';

const mailtoHref = `mailto:${CAREER_EMAIL}?subject=${encodeURIComponent(
  'Postulación - Grupo Constructor Uruguay'
)}&body=${encodeURIComponent(
  [
    'Hola equipo de Grupo Constructor Uruguay,',
    '',
    'Me gustaría postularme para trabajar con ustedes.',
    '- Nombre: ',
    '- Teléfono / WhatsApp: ',
    '- Especialidad / Oficio: ',
    '- Departamento / Zona: ',
    '',
    'Adjunto mi CV.',
  ].join('\n')
)}`;

export default function Careers() {
  return (
    <section
      id="trabaja-con-nosotros"
      className="border-t border-neutral-800 bg-[#111111] px-5 py-14 text-center text-white"
    >
      <div className="mx-auto max-w-2xl">
        <span className="text-xs font-bold tracking-[0.16em] text-yellow-400 uppercase">
          Sumate al equipo
        </span>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Trabajá con nosotros
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
          Buscamos oficiales, medio oficiales y personal comprometido para obras,
          reformas y estructuras en todo el país. Envianos tu CV o un resumen de
          tu experiencia por correo.
        </p>
        <div className="mt-6">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center rounded-md border border-yellow-400 px-6 py-3 text-sm font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-neutral-950"
          >
            Enviar CV por email
          </a>
        </div>
      </div>
    </section>
  );
}
