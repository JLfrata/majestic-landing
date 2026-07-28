import { IconWhatsApp } from "./icons";

const WHATSAPP_LINK =
  "https://wa.me/5548999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20na%20Cl%C3%ADnica%20Majestic.";

const NAV_ITEMS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone/70 bg-linen/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-10">
        <a href="#topo" className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-medium tracking-tight text-ink">
            Majestic
          </span>
          <span className="hidden font-sans text-[11px] uppercase tracking-[0.2em] text-sage-dark sm:inline">
            Estética &amp; Saúde
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-[15px] text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-[14px] font-medium text-cream shadow-card transition-transform hover:-translate-y-0.5 hover:bg-teal-light"
        >
          <IconWhatsApp className="h-4 w-4 text-cream" />
          <span className="hidden sm:inline">Agendar consulta</span>
          <span className="sm:hidden">Agendar</span>
        </a>
      </div>
    </header>
  );
}

export { WHATSAPP_LINK };
