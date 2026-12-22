import { useState } from 'react';

const CAREER_EMAIL = 'grupoconstructor@hotmail.com';

const mailtoHref = `mailto:${CAREER_EMAIL}?subject=${encodeURIComponent(
  'Postulación - Grupo Constructor Uruguay'
)}`;

const outlookWebHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
  CAREER_EMAIL
)}&subject=${encodeURIComponent('Postulación - Grupo Constructor Uruguay')}`;

export default function Careers() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CAREER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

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
          En Grupo Constructor Uruguay valoramos el compromiso, la precisión
          técnica y el trabajo en equipo. Si deseás formar parte de nuestros
          próximos proyectos, envianos tu currículum para integrar nuestra base
          de talentos.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center rounded-md border border-yellow-400 px-6 py-3 text-sm font-semibold text-yellow-400 transition hover:bg-yellow-400 hover:text-neutral-950"
          >
            Enviar CV por email
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center rounded-md border border-neutral-700 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-neutral-500 hover:text-white"
          >
            {copied ? 'Correo copiado' : 'Copiar correo'}
          </button>

          <a
            href={outlookWebHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md px-4 py-3 text-sm font-medium text-neutral-400 underline underline-offset-4 transition hover:text-yellow-400"
          >
            Abrir en Outlook Web
          </a>
        </div>

        <p className="mt-4 text-xs text-neutral-500">{CAREER_EMAIL}</p>
      </div>
    </section>
  );
}
