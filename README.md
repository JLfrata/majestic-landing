# Clínica Majestic — Landing Page

Landing page em **Next.js 14 (App Router)**, **TypeScript** e **Tailwind CSS**
para a Clínica Majestic Estética e Saúde (Florianópolis, Balneário).

## Como rodar

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:3000`.

## Antes de publicar

- Troque o número em `components/Header.tsx` (constante `WHATSAPP_LINK`) pelo
  WhatsApp real da clínica.
- Ajuste endereço, telefone e e-mail em `components/Footer.tsx` e
  `components/ContactForm.tsx`.
- O mapa no rodapé usa um embed genérico do Google Maps por bairro/cidade;
  substitua `MAPA_SRC` em `components/Footer.tsx` pelo link de "Compartilhar
  > Incorporar mapa" do endereço exato da clínica.
- O formulário de agendamento é apenas visual (`e.preventDefault()` em
  `components/ContactForm.tsx`); conecte-o a um serviço de e-mail, CRM ou
  API própria antes de publicar.

## Estrutura

```
app/
  layout.tsx      → fontes (Fraunces + Inter), metadata e SEO básico
  page.tsx        → monta as seções da página
  globals.css     → estilos base e acessibilidade
components/
  Header.tsx      → logo, navegação e CTA
  Hero.tsx        → seção principal com a "linha do equilíbrio"
  Services.tsx    → grid assimétrico dos 5 serviços
  About.tsx       → seção "Sobre" com diferenciais
  ContactForm.tsx → formulário de agendamento + dados de contato
  Footer.tsx      → contato, redes sociais e mapa
  HorizonDivider.tsx → elemento gráfico de assinatura (divisor ondulado)
  icons.tsx       → ícones SVG próprios para cada serviço
```

## Direção de design

- **Paleta**: linho (`#EFEBE2`), tinta (`#20302C`), verde-sálvia
  (`#7C9186`), verde-mar profundo (`#1F3D3A`) e latão (`#B08D57`) —
  cores sóbrias, associadas ao mar e à natureza de Florianópolis, sem
  gradientes neon.
- **Tipografia**: Fraunces (display, com itálico) para títulos + Inter para
  texto corrido.
- **Elemento de assinatura**: a "linha do equilíbrio", um divisor SVG
  ondulado que remete ao encontro do mar com a areia — reaparece no herói,
  entre seções e no rodapé, reforçando o conceito de equilíbrio entre
  estética, corpo e mente.
