import { MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { InstagramIcon, TikTokIcon, FacebookIcon } from './SocialIcons';

const WHATSAPP_URL =
  'https://wa.me/59896739576?text=Hola%2C%20quiero%20consultar%20por%20un%20presupuesto%20con%20Grupo%20Constructor%20Uruguay';

export default function ContactCTA() {
  return (
    <section
      id="contacto"
      className="bg-neutral-950 py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto bg-neutral-900 border-2 border-yellow-400 rounded-2xl p-8 sm:p-12 lg:p-16 text-center">
        <span className="inline-flex items-center gap-2 text-yellow-400 font-bold uppercase tracking-wider text-xs sm:text-sm mb-4">
          <MapPin className="w-4 h-4" />
          Montevideo y Área Metropolitana
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          ¿Tenés una obra o reforma en mente?
        </h2>

        <p className="mt-4 text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto">
          Escribinos ahora y pedí tu presupuesto sin compromiso. Te respondemos a
          la brevedad para asesorarte.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-yellow-400 hover:bg-yellow-500 text-neutral-950 font-extrabold text-lg px-8 py-4 rounded-xl transition-colors"
          >
            <WhatsAppIcon className="w-6 h-6" />
            WhatsApp: 096 739 576
          </a>
        </div>

        {/* Redes Sociales */}
        <div className="mt-8 pt-8 border-t border-neutral-800 flex flex-wrap items-center justify-center gap-8 text-sm font-medium text-zinc-300">
          <a
            href="https://www.instagram.com/grupo_constructor_uruguay/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-yellow-400 transition-colors"
          >
            <InstagramIcon className="w-5 h-5" />
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@grupo_constructor_uy?lang=es-419"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-yellow-400 transition-colors"
          >
            <TikTokIcon className="w-5 h-5" />
            TikTok
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61597317582219"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-yellow-400 transition-colors"
          >
            <FacebookIcon className="w-5 h-5" />
            Facebook
          </a>
        </div>
      </div>
    </section>
  );
}