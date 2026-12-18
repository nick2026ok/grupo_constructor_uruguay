import { ArrowDown } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_URL =
  'https://wa.me/59896739576?text=Hola%2C%20quiero%20consultar%20por%20un%20presupuesto%20con%20Grupo%20Constructor%20Uruguay';

export default function Hero() {
  return (
    <section className="relative bg-neutral-950 overflow-hidden">
      {/* Fondo preparado para foto real de obra: cambia la URL en backgroundImage */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/70" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-yellow-400/40 text-yellow-400 text-xs sm:text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            Montevideo y Área Metropolitana
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Soluciones integrales en{' '}
            <span className="text-yellow-400">construcción, reformas</span> y
            estructuras en Uruguay
          </h1>

          <p className="mt-6 text-base sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">
            Obra nueva, ampliaciones, isopanel y mantenimiento edilicio con
            seriedad, cumplimiento y presupuestos sin costo.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-neutral-950 font-bold text-base px-8 py-4 rounded-lg transition-colors shadow-lg shadow-yellow-400/10"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/80 hover:border-yellow-400 hover:text-yellow-400 text-white font-semibold text-base px-8 py-4 rounded-lg transition-colors"
            >
              Ver servicios
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}