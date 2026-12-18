import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_URL =
  'https://wa.me/59896739576?text=Hola%2C%20quiero%20consultar%20por%20un%20presupuesto%20con%20Grupo%20Constructor%20Uruguay';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 bg-yellow-400 hover:bg-yellow-500 text-neutral-950 rounded-full shadow-xl shadow-black/40 border-2 border-neutral-950 transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}