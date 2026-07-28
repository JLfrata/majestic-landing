import { WHATSAPP_LINK } from "./Header";
import HorizonDivider from "./HorizonDivider";

const REDES = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "WhatsApp", href: WHATSAPP_LINK },
];

const MAPA_SRC =
  "https://www.google.com/maps?q=Balne%C3%A1rio,%20Florian%C3%B3polis%20-%20SC&output=embed";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-content px-6 pt-16 md:px-10">
        <HorizonDivider tone="teal" />
      </div>

      <div className="mx-auto grid max-w-content gap-12 px-6 py-14 md:grid-cols-[1fr_1fr_1.1fr] md:gap-10 md:px-10">
        <div>
          <p className="font-display text-2xl italic text-cream">Majestic</p>
          <p className="mt-1 font-sans text-[12px] uppercase tracking-[0.2em] text-cream/50">
            Estética &amp; Saúde
          </p>
          <p className="mt-5 max-w-xs font-sans text-[14.5px] leading-relaxed text-cream/60">
            Harmonização facial e corporal, quiropraxia, nutrição, hipnose e
            massoterapia, em Balneário, Florianópolis.
          </p>
        </div>

        <div>
          <p className="font-sans text-[12px] uppercase tracking-[0.2em] text-cream/45">
            Contato
          </p>
          <ul className="mt-4 space-y-2 font-sans text-[14.5px] text-cream/75">
            <li>Balneário, Florianópolis · SC</li>
            <li>(48) 9 9999-9999</li>
            <li>contato@clinicamajestic.com.br</li>
          </ul>

          <p className="mt-6 font-sans text-[12px] uppercase tracking-[0.2em] text-cream/45">
            Redes sociais
          </p>
          <ul className="mt-4 flex gap-5 font-sans text-[14.5px] text-cream/75">
            {REDES.map((rede) => (
              <li key={rede.label}>
                <a
                  href={rede.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-light"
                >
                  {rede.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-hidden rounded-xl2 border border-cream/15">
          <iframe
            title="Localização da Clínica Majestic em Balneário, Florianópolis"
            src={MAPA_SRC}
            width="100%"
            height="220"
            style={{ border: 0, filter: "grayscale(0.4) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="border-t border-cream/10 px-6 py-6 md:px-10">
        <p className="mx-auto max-w-content font-sans text-[12.5px] text-cream/40">
          © {new Date().getFullYear()} Clínica Majestic Estética e Saúde. Todos
          os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
