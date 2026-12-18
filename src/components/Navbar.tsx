import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_URL =
  'https://wa.me/59896739576?text=Hola%2C%20quiero%20consultar%20por%20un%20presupuesto%20con%20Grupo%20Constructor%20Uruguay';

const navLinks = [
  { name: 'Servicios', href: '#servicios' },
  { name: 'Por qué elegirnos', href: '#nosotros' },
  { name: 'Proceso', href: '#proceso' },
  { name: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo y Nombre */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Grupo Constructor Uruguay"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-yellow-400 transition-colors">
              Grupo Constructor <span className="text-yellow-400">Uruguay</span>
            </span>
          </a>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-300 hover:text-yellow-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-neutral-950 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Pedir Presupuesto
            </a>
          </nav>

          {/* Botón Menú Móvil */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-neutral-900 focus:outline-none"
            aria-label="Abrir menú"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-2 text-base font-medium text-zinc-200 hover:text-yellow-400 border-b border-neutral-800/60"
            >
              {link.name}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-neutral-950 font-bold py-3 rounded-lg transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Pedir Presupuesto
          </a>
        </div>
      )}
    </header>
  );
}