import HorizonDivider from "./HorizonDivider";

const DIFERENCIAIS = [
  {
    title: "Avaliação integrada",
    text: "Antes de qualquer procedimento, entendemos como estética, postura, alimentação e rotina se conectam no seu caso.",
  },
  {
    title: "Profissionais especializados",
    text: "Cada área é conduzida por quem se dedica só a ela — sem generalismo, com atualização constante.",
  },
  {
    title: "Ambiente pensado para durar a sessão inteira",
    text: "Salas silenciosas, tempo de atendimento respeitado e nada de pressa entre um paciente e outro.",
  },
  {
    title: "A dois passos da orla",
    text: "Localização em Balneário, Florianópolis — fácil de chegar antes ou depois de um dia na praia.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="bg-teal py-20 text-cream md:py-28">
      <div className="mx-auto grid max-w-content gap-16 px-6 md:grid-cols-2 md:gap-14 md:px-10">
        <div>
          <p className="eyebrow font-sans text-[12px] font-semibold uppercase text-gold-light">
            Sobre a Majestic
          </p>
          <h2 className="mt-4 font-display text-[2.1rem] italic leading-tight sm:text-[2.5rem]">
            Uma clínica construída em volta de uma ideia simples
          </h2>
          <p className="mt-5 max-w-md font-sans text-[16px] leading-relaxed text-cream/80">
            Estética e saúde raramente são tratadas como parte da mesma
            conversa. Na Majestic, elas dividem o mesmo endereço, o mesmo
            prontuário e a mesma atenção — para que cuidar da aparência não
            signifique ignorar o corpo, e cuidar do corpo não signifique
            abrir mão de se sentir bem consigo mesmo.
          </p>
          <div className="mt-10 max-w-md">
            <HorizonDivider tone="teal" />
          </div>
        </div>

        <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {DIFERENCIAIS.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-lg italic text-cream">
                {item.title}
              </dt>
              <dd className="mt-2 font-sans text-[14.5px] leading-relaxed text-cream/70">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
