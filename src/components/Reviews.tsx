import { useState } from 'react';

type ReviewSource = 'Google' | 'Facebook' | 'WhatsApp verificado';

export interface ReviewItem {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  workType: string;
  location: string;
  source: ReviewSource;
  date: string;
}

const WHATSAPP_NUMBER = '59896739576';
// Reemplazar por el enlace directo de reseñas de Google Business Profile o Facebook
const GOOGLE_REVIEW_URL = 'https://g.page/r/CYSvNbQUa7oeEBM/review';

// Mantener vacío hasta contar con testimonios reales verificados (no publicar reseñas ficticias).
const REVIEWS: ReviewItem[] = [];

function buildWhatsAppReferencesUrl() {
  const message =
    'Hola Grupo Constructor Uruguay, quiero consultar referencias de trabajos anteriores antes de avanzar con mi obra.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function StarRating({ rating }: { rating: ReviewItem['rating'] }) {
  return (
    <div
      className="flex items-center gap-1 text-[#f5b800]"
      aria-label={`Calificación: ${rating} de 5 estrellas`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <span
            key={index}
            aria-hidden="true"
            className={filled ? 'text-[#f5b800]' : 'text-neutral-600'}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}

export default function Reviews() {
  const [selectedSource, setSelectedSource] = useState<'Todas' | ReviewSource>('Todas');

  const visibleReviews =
    selectedSource === 'Todas'
      ? REVIEWS
      : REVIEWS.filter((review) => review.source === selectedSource);

  const hasReviewLink = !GOOGLE_REVIEW_URL.includes('reemplazar-enlace-resenas');

  return (
    <section
      id="resenas"
      className="scroll-mt-24 border-t border-neutral-800 bg-[#0d0e11] px-5 py-20 text-[#f5f6f8]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#f5b800] uppercase">
              Testimonios / Experiencias reales
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-300">
              Cumplimiento por etapas, trato directo y prolijidad en obra en todo
              Uruguay, respaldados por entregas verificables.
            </p>
          </div>

          {REVIEWS.length > 0 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar reseñas">
              {(['Todas', 'Google', 'Facebook', 'WhatsApp verificado'] as const).map(
                (source) => {
                  const isActive = selectedSource === source;
                  return (
                    <button
                      key={source}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSource(source)}
                      className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? 'border-[#f5b800] bg-[#f5b800] text-[#0d0e11]'
                          : 'border-neutral-700 bg-[#141518] text-neutral-300 hover:border-[#f5b800] hover:text-white'
                      }`}
                    >
                      {source}
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>

        {/* Grilla o estado vacío */}
        {visibleReviews.length === 0 ? (
          <div className="mt-10 rounded-xl border border-neutral-800 bg-[#141518] px-6 py-12 text-center sm:px-10">
            <p className="text-xs font-bold tracking-[0.14em] text-[#f5b800] uppercase">
              Registro en construcción
            </p>
            <h3 className="mt-2 text-xl font-bold text-white">
              Aún no hay reseñas públicas cargadas en esta sección
            </h3>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-neutral-300">
              No publicamos testimonios ficticios. A medida que cerramos etapas y
              entregas en Uruguay, sumamos reseñas verificadas de clientes. Si
              estás evaluando contratar, podés pedir referencias directas por
              WhatsApp.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col rounded-xl border border-neutral-800 bg-[#141518] p-6 transition hover:border-neutral-700"
              >
                <div className="flex items-center justify-between gap-3">
                  <StarRating rating={review.rating} />
                  <span className="rounded border border-[#f5b800]/30 bg-[#0d0e11] px-2.5 py-0.5 text-[11px] font-semibold text-[#f5b800]">
                    {review.source}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-neutral-200">
                  “{review.comment}”
                </p>

                <div className="mt-auto border-t border-neutral-800 pt-4">
                  <p className="text-sm font-bold text-white">{review.author}</p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    {review.workType} · {review.location}
                  </p>
                  <p className="mt-1 text-[11px] text-neutral-500">{review.date}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA al pie */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-neutral-800 bg-[#141518] px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-white">
              ¿Ya trabajaste con Grupo Constructor Uruguay o querés referencias?
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              Compartí tu experiencia o consultá por WhatsApp antes de coordinar visita.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasReviewLink ? (
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-[#f5b800] px-4 py-2.5 text-sm font-semibold text-[#f5b800] transition hover:bg-[#f5b800] hover:text-[#0d0e11]"
              >
                Dejar una reseña
              </a>
            ) : (
              <a
                href={buildWhatsAppReferencesUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-[#f5b800] px-4 py-2.5 text-sm font-semibold text-[#f5b800] transition hover:bg-[#f5b800] hover:text-[#0d0e11]"
              >
                Pedir enlace de reseña
              </a>
            )}
            <a
              href={buildWhatsAppReferencesUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-white transition hover:text-[#f5b800]"
            >
              Consultar referencias en WhatsApp <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
