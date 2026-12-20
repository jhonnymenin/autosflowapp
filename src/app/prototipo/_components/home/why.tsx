"use client";

/**
 * FE-06 — Por que a AutosFlow (proposta), como no material de apoio: os quatro
 * cartões do bloco atual (o primeiro com o texto revisto, menos técnico), um
 * "Como funciona" em três passos e a faixa de números — só com dados reais.
 */
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { Check } from "../icons";
import { FeTag } from "../shell";
import { ease } from "../motion";
import { Odometer } from "../ui";

const reasons = [
  { title: "O que está no anúncio está no carro", text: "Ano, quilometragem, cor e valor saem direto do cadastro do veículo." },
  { title: "Sem pressão e sem letras pequenas", text: "Você entende cada etapa da negociação e decide no seu tempo." },
  { title: "Laudo e histórico na mesa", text: "Laudo cautelar, histórico e inspeção mecânica antes de você decidir." },
  { title: "Com você depois da entrega", text: "Documentação, transferência e financiamento resolvidos com a gente." },
];

const steps = [
  { title: "Escolha com informação", text: "Fotos da própria unidade, ficha conferida e preço claro." },
  { title: "Negocie sem pressão", text: "Proposta pelo WhatsApp, troca, entrada e financiamento." },
  { title: "Saia com tudo resolvido", text: "Documentação e transferência por nossa conta." },
];

export interface Stat {
  value: string;
  prefix?: string;
  suffix?: string;
  label: string;
}

export function Why({ stats }: { stats: Stat[] }) {
  const roadRef = useRef<HTMLDivElement>(null);
  const seen = useInView(roadRef, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const run = seen || !!reduce;

  return (
    <section id="como-funciona" aria-labelledby="why-titulo" className="soft relative scroll-mt-24 py-20 sm:py-24">
      <FeTag code="FE-06" title="Por que a AutosFlow" status="Proposta" className="left-4 top-4 sm:left-10" />
      <div className="container-p">
        <p className="t-spec text-[var(--ink-mute)]">Por que a AutosFlow</p>
        <h2 id="why-titulo" className="t-display mt-3 max-w-4xl">
          Segurança em cada etapa, do anúncio à chave na mão.
        </h2>

        {/* Os quatro motivos: colunas separadas por linha fina, sem ícone nem caixa. */}
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-12 grid border-t border-[var(--hairline-strong)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((reason) => (
            <motion.li
              key={reason.title}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
              className="border-b border-[var(--hairline-strong)] py-7 sm:odd:pr-8 sm:even:border-l sm:even:pl-8 lg:border-b-0 lg:border-l lg:px-8 lg:pt-8 lg:pb-2 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-[20px] leading-snug font-semibold">{reason.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[var(--body)]">{reason.text}</p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Como funciona, em três passos, numa linha que se desenha. */}
        <div ref={roadRef} className="mt-16 bg-white px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12">
          <h3 className="t-title">Como funciona</h3>
          <div className="relative mt-10">
            <div aria-hidden="true" className="absolute top-[19px] right-[16.66%] left-[16.66%] hidden h-[2px] bg-[var(--hairline)] md:block">
              <motion.div
                className="absolute inset-0 origin-left bg-[var(--ink)]"
                initial={{ scaleX: 0 }}
                animate={run ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1.6, delay: 0.3, ease }}
              />
              <motion.span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--blue)]"
                initial={{ left: "0%", opacity: 0 }}
                animate={run ? { left: "100%", opacity: [0, 1, 1, 0] } : {}}
                transition={{ duration: 1.6, delay: 0.3, ease }}
              />
            </div>
            <ol className="relative grid gap-8 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4 md:flex-col md:items-center md:text-center">
                  <motion.span
                    initial={{ backgroundColor: "#ffffff", color: "#262626", borderColor: "#cccccc" }}
                    animate={run ? { backgroundColor: i === steps.length - 1 ? "#1460f2" : "#262626", color: "#ffffff", borderColor: i === steps.length - 1 ? "#1460f2" : "#262626" } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.55 }}
                    className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border"
                  >
                    <Check className="h-5 w-5" />
                  </motion.span>
                  <span>
                    <span className="block text-[18px] font-semibold md:mt-5">{step.title}</span>
                    <span className="mt-1.5 block text-[16px] leading-relaxed text-[var(--body)]">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Faixa de números (só dados reais): ficha técnica com linha fina entre as células. */}
        <div className="mt-16 grid grid-cols-2 border-t border-[var(--hairline-strong)] lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-[var(--hairline-strong)] py-7 pr-4 even:border-l even:pl-5 lg:border-b-0 lg:border-l lg:px-8 lg:pt-8 lg:pb-2 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="text-[clamp(2.25rem,4.2vw,3.75rem)] leading-none text-[var(--ink)]">
                {stat.prefix && <span className="t-num mr-1 align-top text-[0.4em] text-[var(--ink-mute)]">{stat.prefix}</span>}
                <Odometer value={stat.value} />
                {stat.suffix && <span className="t-num">{stat.suffix}</span>}
              </p>
              <p className="mt-3 text-[15px] text-[var(--body)]">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-[var(--ink-mute)]">Números do estoque publicado no site. A faixa só mostra dados reais.</p>
      </div>
    </section>
  );
}
