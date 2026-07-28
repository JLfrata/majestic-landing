import { WHATSAPP_LINK } from "./Header";
import { IconWhatsApp } from "./icons";
import HorizonDivider from "./HorizonDivider";

const SERVICE_TAGS = [
  "Harmonização",
  "Quiropraxia",
  "Nutrição",
  "Hipnose",
  "Massoterapia",
];

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-14 md:pt-20">
      <div className="mx-auto grid max-w-content gap-14 px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:px-10">
        {/* Coluna de texto */}
        <div className="animate-fadeUp">
          <p className="eyebrow font-sans text-[12px] font-semibold uppercase text-gold-dark">
            Clínica Majestic · Florianópolis, Balneário
          </p>

          <h1 className="mt-5 max-w-xl font-display text-[2.6rem] italic leading-[1.08] text-ink sm:text-[3.2rem] md:text-[3.6rem]">
            O cuidado que une a{" "}
            <span className="not-italic text-teal">pele</span>, o{" "}
            <span className="not-italic text-teal">corpo</span> e a{" "}
            <span className="not-italic text-teal">mente</span>.
          </h1>

          <p className="mt-6 max-w-md font-sans text-[16.5px] leading-relaxed text-ink/75">
            Cinco especialidades sob o mesmo teto, pensadas para quem vive
            perto do mar e não abre mão de se sentir bem: harmonização facial
            e corporal, quiropraxia, nutrição, hipnose e massoterapia — em
            atendimentos individuais, sem pressa.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-teal px-7 py-3.5 font-sans text-[15px] font-medium text-cream shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-teal-light"
            >
              <IconWhatsApp className="h-[18px] w-[18px] text-cream" />
              Agendar pelo WhatsApp
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 font-sans text-[15px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-ink/5"
            >
              Solicitar orçamento
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {SERVICE_TAGS.map((tag) => (
              <span
                key={tag}
                className="font-sans text-[13px] text-ink/55 before:mr-2 before:content-['—']"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Coluna gráfica: linha do horizonte / equilíbrio */}
        <div className="relative flex items-center justify-center">
          <div className="relative aspect-square w-full max-w-[420px] rounded-xl2 border border-stone-dark/60 bg-cream p-8 shadow-soft">
            <p className="font-display text-sm italic text-sage-dark">
              Linha do equilíbrio
            </p>
            <div className="mt-6 flex h-[calc(100%-3rem)] flex-col justify-between">
              {["Estética", "Corpo", "Mente"].map((label, i) => (
                <div key={label} className="animate-drift" style={{ animationDelay: `${i * 0.6}s` }}>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[13px] uppercase tracking-[0.15em] text-ink/50">
                      {label}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </div>
                  <HorizonDivider tone="linen" />
                </div>
              ))}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-xl2 border border-sage/40 md:-bottom-8 md:-left-8"
          />
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <HorizonDivider tone="linen" />
      </div>
    </section>
  );
}
