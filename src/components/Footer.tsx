export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Grupo Constructor Uruguay"
            className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400 bg-neutral-900"
          />
          <div>
            <p className="font-bold text-white leading-tight">
              Grupo Constructor <span className="text-yellow-400">Uruguay</span>
            </p>
            <p className="text-xs text-zinc-500">
              © {currentYear} Grupo Constructor Uruguay. Todos los derechos reservados.
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
          <a href="#servicios" className="hover:text-yellow-400 transition-colors">
            Servicios
          </a>
          <a href="#nosotros" className="hover:text-yellow-400 transition-colors">
            Por qué elegirnos
          </a>
          <a href="#proceso" className="hover:text-yellow-400 transition-colors">
            Proceso
          </a>
          <a href="#contacto" className="hover:text-yellow-400 transition-colors">
            Contacto
          </a>
        </nav>
      </div>
    </footer>
  );
}