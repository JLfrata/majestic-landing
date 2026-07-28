import {
  IconHarmonizacao,
  IconQuiropraxia,
  IconNutricao,
  IconHipnose,
  IconMassoterapia,
} from "./icons";

const SERVICES = [
  {
    icon: IconHarmonizacao,
    title: "Harmonização facial e corporal",
    description:
      "Procedimentos que respeitam a anatomia natural de cada rosto e corpo, com planejamento individual e resultados progressivos — sem exageros.",
    span: "md:col-span-3 md:row-span-2",
    featured: true,
  },
  {
    icon: IconQuiropraxia,
    title: "Quiropraxia",
    description:
      "Ajustes manuais para aliviar dores na coluna e nas articulações, melhorar a postura e devolver mobilidade ao dia a dia.",
    span: "md:col-span-3",
    featured: false,
  },
  {
    icon: IconNutricao,
    title: "Nutrição",
    description:
      "Planos alimentares construídos com base na sua rotina real, não em dietas prontas — o objetivo é sustentar resultados a longo prazo.",
    span: "md:col-span-2",
    featured: false,
  },
  {
    icon: IconHipnose,
    title: "Hipnose clínica",
    description:
      "Uma abordagem complementar para ansiedade, sono e hábitos que resistem à força de vontade sozinha.",
    span: "md:col-span-2",
    featured: false,
  },
  {
    icon: IconMassoterapia,
    title: "Massoterapia",
    description:
      "Técnicas manuais para tensão muscular, circulação e relaxamento profundo, indicadas para quem vive sob pressão constante.",
    span: "md:col-span-2",
    featured: false,
  },
];

export default function Services() {
  return (
    <section id="servicos" className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-28">
      <div className="max-w-2xl">
        <p className="eyebrow font-sans text-[12px] font-semibold uppercase text-gold-dark">
          O que tratamos
        </p>
        <h2 className="mt-4 font-display text-[2.1rem] italic leading-tight text-ink sm:text-[2.5rem]">
          Cinco caminhos, um só cuidado
        </h2>
        <p className="mt-4 font-sans text-[16px] leading-relaxed text-ink/70">
          Cada especialidade é conduzida por profissionais dedicados àquela
          área — o que muda é a integração: seu histórico acompanha você
          entre os atendimentos, dentro da mesma clínica.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-6">
        {SERVICES.map(({ icon: Icon, title, description, span, featured }) => (
          <article
            key={title}
            className={`group relative flex flex-col justify-between rounded-xl2 border p-8 transition-colors ${span} ${
              featured
                ? "border-teal/30 bg-teal text-cream"
                : "border-stone-dark/50 bg-cream text-ink hover:border-sage/60"
            }`}
          >
            <div>
              <Icon
                className={`h-9 w-9 ${
                  featured ? "text-gold-light" : "text-sage-dark"
                }`}
              />
              <h3
                className={`mt-6 font-display text-xl italic ${
                  featured ? "text-cream" : "text-ink"
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-3 font-sans text-[15px] leading-relaxed ${
                  featured ? "text-cream/80" : "text-ink/70"
                }`}
              >
                {description}
              </p>
            </div>

            {featured && (
              <p className="mt-8 font-sans text-[13px] uppercase tracking-[0.15em] text-gold-light">
                Especialidade principal da casa
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
