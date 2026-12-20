import { whatsapp } from "./content";
import s from "./propuestas.module.css";

export function WhatsAppIcon({ size = 23 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 2.11.54 4.15 1.57 5.96L.05 23.9l6.08-1.55c1.72.94 3.69 1.44 5.87 1.44 6.63 0 12-5.37 12-12S18.63 0 12 0zm.01 21.86c-1.85 0-3.63-.5-5.2-1.44l-.37-.22-3.62.93.97-3.52-.24-.38c-.95-1.54-1.46-3.3-1.46-5.12 0-5.52 4.49-10.01 10.01-10.01 5.52 0 10.01 4.49 10.01 10.01s-4.49 10.01-10.01 10.01zM17.72 14.8c-.29-.15-1.73-.85-1.99-.94-.26-.1-.45-.15-.63.15-.19.3-.72.94-.89 1.13-.16.19-.33.21-.62.1-.29-.15-1.21-.45-2.3-1.43-.85-.76-1.42-1.7-1.58-2-.16-.3-.02-.46.12-.61.13-.14.3-.35.45-.52.15-.17.2-.29.3-.5.1-.2.05-.38-.02-.53-.07-.15-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49-.16 0-.34-.01-.52-.01-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26 0 1.33.98 2.61 1.12 2.79.14.18 1.92 2.93 4.65 4.11.65.28 1.15.44 1.55.56.65.21 1.25.18 1.72.11.53-.08 1.62-.66 1.85-1.29.23-.63.23-1.17.16-1.29s-.26-.2-.55-.35z"/></svg>;
}

export default function WhatsAppFloat() {
  return <a className={s.whatsappFloat} href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Enviar mensaje por WhatsApp" title="Enviar mensaje por WhatsApp"><WhatsAppIcon size={28}/><span>WhatsApp</span></a>;
}
