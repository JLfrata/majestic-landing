"use client";

import { WHATSAPP_LINK } from "./Header";
import { IconWhatsApp } from "./icons";

const SERVICOS_OPCOES = [
  "Harmonização facial e corporal",
  "Quiropraxia",
  "Nutrição",
  "Hipnose clínica",
  "Massoterapia",
  "Ainda não sei — quero orientação",
];

const PERIODOS = ["Manhã", "Tarde", "Início da noite"];

export default function ContactForm() {
  return (
    <section id="contato" className="mx-auto max-w-content px-6 py-20 md:px-10 md:py-28">
      <div className="grid gap-14 md:grid-cols-[1fr_1.15fr] md:gap-10">
        {/* Informações de contato */}
        <div>
          <p className="eyebrow font-sans text-[12px] font-semibold uppercase text-gold-dark">
            Vamos conversar
          </p>
          <h2 className="mt-4 font-display text-[2.1rem] italic leading-tight text-ink sm:text-[2.5rem]">
            Agende sua consulta
          </h2>
          <p className="mt-5 max-w-sm font-sans text-[16px] leading-relaxed text-ink/70">
            Preencha o formulário ao lado ou fale diretamente pelo WhatsApp —
            respondemos em horário comercial, geralmente no mesmo dia.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-teal px-6 py-3 font-sans text-[14.5px] font-medium text-cream shadow-card transition-transform hover:-translate-y-0.5 hover:bg-teal-light"
          >
            <IconWhatsApp className="h-[17px] w-[17px] text-cream" />
            Falar no WhatsApp agora
          </a>

          <div className="mt-12 space-y-6 border-t border-stone-dark/60 pt-8">
            <div>
              <p className="font-sans text-[12px] uppercase tracking-[0.15em] text-ink/45">
                Endereço
              </p>
              <p className="mt-1 font-sans text-[15px] text-ink/80">
                Balneário, Florianópolis · SC
              </p>
            </div>
            <div>
              <p className="font-sans text-[12px] uppercase tracking-[0.15em] text-ink/45">
                Horário de atendimento
              </p>
              <p className="mt-1 font-sans text-[15px] text-ink/80">
                Segunda a sexta, 8h às 19h · Sábado, 8h às 12h
              </p>
            </div>
          </div>
        </div>

        {/* Formulário visual */}
        <form
          className="rounded-xl2 border border-stone-dark/50 bg-cream p-8 shadow-card md:p-10"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="font-sans text-[13px] font-medium text-ink/70">
                Nome completo
              </span>
              <input
                type="text"
                name="nome"
                placeholder="Como podemos te chamar?"
                className="rounded-lg border border-stone-dark/60 bg-linen px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-sans text-[13px] font-medium text-ink/70">
                WhatsApp
              </span>
              <input
                type="tel"
                name="telefone"
                placeholder="(48) 9 9999-9999"
                className="rounded-lg border border-stone-dark/60 bg-linen px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-sans text-[13px] font-medium text-ink/70">
                E-mail
              </span>
              <input
                type="email"
                name="email"
                placeholder="seu@email.com"
                className="rounded-lg border border-stone-dark/60 bg-linen px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="font-sans text-[13px] font-medium text-ink/70">
                Serviço de interesse
              </span>
              <select
                name="servico"
                defaultValue=""
                className="rounded-lg border border-stone-dark/60 bg-linen px-4 py-3 font-sans text-[15px] text-ink focus:border-sage focus:outline-none"
              >
                <option value="" disabled>
                  Selecione um serviço
                </option>
                {SERVICOS_OPCOES.map((servico) => (
                  <option key={servico} value={servico}>
                    {servico}
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="font-sans text-[13px] font-medium text-ink/70">
                Melhor período para contato
              </legend>
              <div className="mt-3 flex flex-wrap gap-3">
                {PERIODOS.map((periodo) => (
                  <label
                    key={periodo}
                    className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-dark/60 bg-linen px-4 py-2 font-sans text-[13.5px] text-ink/80 has-[:checked]:border-gold has-[:checked]:bg-gold/10"
                  >
                    <input
                      type="radio"
                      name="periodo"
                      value={periodo}
                      className="accent-gold"
                    />
                    {periodo}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="font-sans text-[13px] font-medium text-ink/70">
                Mensagem (opcional)
              </span>
              <textarea
                name="mensagem"
                rows={3}
                placeholder="Conte um pouco sobre o que você procura"
                className="resize-none rounded-lg border border-stone-dark/60 bg-linen px-4 py-3 font-sans text-[15px] text-ink placeholder:text-ink/35 focus:border-sage focus:outline-none"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-full bg-gold px-7 py-3.5 font-sans text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream sm:w-auto"
          >
            Solicitar orçamento
          </button>
          <p className="mt-3 font-sans text-[12.5px] text-ink/45">
            Ao enviar, você concorda em ser contatado pela nossa equipe.
          </p>
        </form>
      </div>
    </section>
  );
}
