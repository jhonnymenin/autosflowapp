"use client";

/**
 * Seções da Análise de UX (ver content.ts para o texto).
 * Linguagem da v3 "Precisão": página branca que se lê como um relatório
 * (listas e tabelas com linha fina, fichas com o número em 700 e o rótulo em
 * caixa alta), faixas suaves para separar seções claras seguidas e azul-marinho
 * só na capa, nos três passos da ordem sugerida e no fecho.
 */
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import Image from "@/components/image";

import { ArrowRight, ArrowUpRight, Check } from "../../_components/icons";
import { Reveal, RevealGroup, RevealItem, WordReveal, ease } from "../../_components/motion";
import { MediaReveal, Odometer, PillLink } from "../../_components/ui";
import {
  allBlocks,
  blocksByPack,
  connections,
  decisionsByPack,
  diagnosis,
  funnels,
  packs,
  personas,
  phase1,
  phase2,
  principles,
  qualityDone,
  qualityPending,
  sections,
  suggestedOrder,
  type Block,
  type DecisionItem,
  type PackKey,
} from "./content";

export interface UxStats {
  cars: number;
  makes: number;
  testimonials: number;
  services: number;
}

/** Etiqueta reta com o código do item (FE-07, CAT-05...). */
function CodeTag({ code }: { code: string }) {
  return <span className="t-num inline-flex bg-[var(--ink)] px-2 py-1 text-[13px] leading-none text-white">{code}</span>;
}

/* -------------------------------------------------------------------------
   Capa
   ---------------------------------------------------------------------- */

export function Cover({ stats }: { stats: UxStats }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const numbers = [
    { value: String(stats.cars), label: "carros reais no estoque" },
    { value: String(stats.makes), label: "marcas" },
    { value: String(stats.testimonials), label: "depoimentos autorizados" },
    { value: String(allBlocks.length), label: "itens nos três pacotes" },
    { value: String(totalDecisions), label: "decisões para fechar" },
  ];

  return (
    <section ref={ref} id="capa" aria-label="Capa" className="night relative overflow-hidden">
      <motion.div aria-hidden="true" style={{ y }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático do protótipo, sem versões em /_img */}
          <img src="/prototipo/sp-noite.jpg" alt="" className="h-full w-full object-cover opacity-45" />
        </motion.div>
        {/* Véu neutro sobre a foto, só para a leitura. */}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--night)_18%,rgb(26_33_41/0.62)_62%,rgb(26_33_41/0.78)_100%)]" />
      </motion.div>

      <div className="container-p relative z-[2] flex min-h-[100svh] flex-col justify-end pt-[calc(4rem+5rem)] pb-14 sm:pb-20">
        <h1 aria-label="A nova experiência AutosFlow" className="t-mega text-[clamp(2.1rem,5.6vw,5.25rem)]">
          <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.15, ease }}>
              A nova experiência
            </motion.span>
          </span>
          {/* O par do logo: "Autos" pesado, "Flow" leve. */}
          <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.27, ease }}>
              Autos<span className="font-light">Flow</span>
            </motion.span>
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="t-lead mt-8 max-w-2xl text-[var(--on-night)]"
        >
          Um autoshopping digital com quatro frentes, comprar, vender, lojista e serviços, num fluxo só. Aqui está como cada
          pessoa vai viver a nova AutosFlow nos três pacotes do time, onde eles se encostam e o que falta decidir.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.62, ease }} className="mt-10">
          <PillLink href="/prototipo" tone="white">
            Ver o protótipo
          </PillLink>
        </motion.div>

        <dl className="mt-16 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse justify-end border-l border-[var(--on-night-line)] pr-4 pl-5">
              <dt className="t-spec mt-3 text-[var(--on-night-mute)]">{n.label}</dt>
              <dd>
                <Odometer value={n.value} className="text-[clamp(2.4rem,4vw,3.75rem)] leading-none" />
              </dd>
            </div>
          ))}
        </dl>

        <nav aria-label="Seções da análise" className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--on-night-line)] pt-6">
          {sections.slice(1).map((section) => (
            <a key={section.id} href={`#${section.id}`} className="link-caps text-[var(--on-night)]">
              {section.label}
            </a>
          ))}
        </nav>
        <p className="t-caption mt-8 text-[var(--on-night-mute)]">
          Protótipo para discussão · atualizado em 20 de dezembro de 2026 · base: pacotes 01 (23/11), 02 (14/12) e 03 (16/12)
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Diagnóstico
   ---------------------------------------------------------------------- */

export function Diagnosis() {
  return (
    <section id="diagnostico" aria-label="Diagnóstico" className="paper section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Onde o site perdia gente." className="t-display" />
        <Reveal delay={0.15}>
          <p className="t-lead mt-6 max-w-2xl text-[var(--body)]">
            Dez pontos da home e oito do catálogo e do cadastro, e o que o novo desenho faz com cada um. Todos vêm dos testes
            e das conversas do time, registrados nos três pacotes.
          </p>
        </Reveal>

        <div className="mt-14 hidden grid-cols-12 gap-6 border-b border-[var(--ink)] px-5 pb-3 lg:grid">
          <span className="t-spec col-span-5 text-[var(--ink-mute)]">Antes</span>
          <span className="t-spec col-span-5 col-start-7 text-[var(--ink)]">Agora</span>
          <span className="t-spec col-span-1 text-right text-[var(--ink-mute)]">Item</span>
        </div>
        <ol className="mt-6 flex flex-col border-b border-[var(--hairline)] lg:mt-0">
          {diagnosis.map((item, i) => (
            <motion.li
              key={item.before}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.05, ease }}
              className="grid gap-3 border-t border-[var(--hairline)] px-5 py-7 transition-colors duration-300 first:border-t-0 hover:bg-[var(--paper-2)] lg:grid-cols-12 lg:items-center lg:gap-6"
            >
              <p className="text-[17px] leading-snug text-[var(--body)] lg:col-span-5">
                <span className="t-spec mb-2 block text-[var(--ink-mute)] lg:hidden">Antes</span>
                {item.before}
              </p>
              <span aria-hidden="true" className="hidden lg:col-span-1 lg:grid lg:place-items-center">
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.25, ease }}
                  className="flex h-10 w-full origin-left items-center"
                >
                  <span className="h-[2px] flex-1 bg-[var(--blue)]" />
                  <ArrowRight className="-ml-2 h-6 w-6 text-[var(--blue)]" />
                </motion.span>
              </span>
              <p className="text-[clamp(1.125rem,1.5vw,1.375rem)] leading-snug font-bold lg:col-span-5">
                <span className="t-spec mb-2 block text-[var(--ink)] lg:hidden">Agora</span>
                {item.after}
              </p>
              <span className="flex flex-wrap gap-1.5 lg:col-span-1 lg:justify-end">
                {item.fe.map((code) => (
                  <CodeTag key={code} code={code} />
                ))}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Personas
   ---------------------------------------------------------------------- */

export function Personas() {
  return (
    <section id="personas" aria-label="Quem usa" className="soft section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Quatro pessoas, quatro frentes." className="t-display" />
        <Reveal delay={0.15}>
          <p className="t-lead mt-6 max-w-2xl text-[var(--body)]">
            Quem chega, o que quer resolver e do que tem medo. São hipóteses a validar em entrevistas, cinco por persona,
            antes de a Fase 1 ir ao ar.
          </p>
        </Reveal>

        <RevealGroup stagger={0.1} className="mt-14 grid gap-6 lg:grid-cols-2">
          {personas.map((persona) => (
            <RevealItem key={persona.key} className="flex flex-col bg-white">
              <MediaReveal className="aspect-[16/8] bg-[var(--card)]">
                <Image src={persona.photo} alt={persona.photoAlt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
              </MediaReveal>
              <div className="flex flex-1 flex-col p-6 sm:p-10">
                <h3 className="t-title">{persona.role}</h3>
                <p className="mt-3 text-[18px] leading-snug text-[var(--body)]">
                  <span className="font-semibold text-[var(--ink)]">{persona.name}.</span> {persona.sketch}
                </p>
                <p className="mt-6 border-l-2 border-[var(--ink)] pl-4 text-[18px] leading-relaxed text-[var(--ink)]">“{persona.job}”</p>
                <div className="mt-8 grid gap-8 border-t border-[var(--hairline)] pt-7 sm:grid-cols-2">
                  <div>
                    <p className="t-spec text-[var(--ink-mute)]">Medos</p>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {persona.fears.map((fear) => (
                        <li key={fear} className="flex gap-3 text-[16px] text-[var(--body)]">
                          <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--error)]" />
                          {fear}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="t-spec text-[var(--ink-mute)]">Precisa ver primeiro</p>
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {persona.firstSee.map((item) => (
                        <li key={item} className="flex gap-3 text-[16px] text-[var(--body)]">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--blue)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap gap-x-7 gap-y-3 pt-9">
                  {persona.where.map((where) => (
                    <Link key={where.label} href={where.href} className="link-caps text-[var(--ink)]">
                      {where.label}
                    </Link>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Bloco a bloco
   ---------------------------------------------------------------------- */

/* Etiquetas retas e neutras: o verde fica só para "No protótipo". */
const statusTone = {
  "Em validação": "bg-[var(--blue-tint)] text-[var(--blue-active)]",
  Proposta: "bg-[var(--paper-3)] text-[var(--ink)]",
} as const;
const phaseTone = {
  "Fase 1": "bg-[var(--ink)] text-white",
  "Fase 2": "bg-white text-[var(--ink)] ring-1 ring-inset ring-[var(--hairline-strong)]",
  "Fase 1 + 2": "bg-[var(--ink)] text-white",
} as const;

/** Abas acessíveis (setas, Home e End) para escolher o pacote. */
function PackTabs({ value, onChange, count, idPrefix, panelId }: { value: PackKey; onChange: (key: PackKey) => void; count: (key: PackKey) => ReactNode; idPrefix: string; panelId: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = packs.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    onChange(packs[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label="Pacotes do time" className="flex flex-wrap gap-x-9 border-b border-[var(--hairline-strong)]">
      {packs.map((pack, i) => {
        const active = pack.key === value;
        return (
          <button
            key={pack.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-${pack.key}`}
            aria-selected={active}
            aria-controls={panelId}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(pack.key)}
            onKeyDown={(event) => onKeyDown(event, i)}
            className="tab -mb-px flex items-baseline gap-2.5 py-4"
          >
            <span className="t-num">{pack.number}</span>
            <span>{pack.label}</span>
            <span className="t-num font-normal">{count(pack.key)}</span>
          </button>
        );
      })}
    </div>
  );
}

function BlockRow({ block }: { block: Block }) {
  const body = (
    <>
      <span
        className={`t-num text-[clamp(1.5rem,2.2vw,2.25rem)] leading-none whitespace-nowrap transition-transform duration-500 group-hover:translate-x-1.5 lg:col-span-2 ${
          block.href ? "text-[var(--blue)]" : "text-[var(--ink)]"
        }`}
      >
        {block.code}
      </span>
      <span className="lg:col-span-4">
        <span className="block text-[clamp(1.2rem,1.6vw,1.5rem)] leading-tight font-bold">{block.title}</span>
        <span className="mt-3 block text-[16px] leading-relaxed text-[var(--body)]">{block.what}</span>
        {block.note && <span className="mt-3 block bg-[var(--paper-2)] px-3 py-2 text-[14px] leading-relaxed text-[var(--ink)]">{block.note}</span>}
      </span>
      <span className="text-[16px] leading-relaxed text-[var(--body)] lg:col-span-3">
        <span className="t-spec mb-1.5 block text-[var(--ink-mute)]">Por quê</span>
        {block.why}
      </span>
      <span className="flex flex-col gap-3 lg:col-span-3">
        <span className="flex flex-wrap gap-1.5">
          {block.events.map((event) => (
            <code key={event} className="bg-[var(--paper-2)] px-2 py-1 font-mono text-[13px] text-[var(--ink)]">
              {event}
            </code>
          ))}
        </span>
        <span className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold">
          <span className={`px-2 py-1 ${phaseTone[block.phase]}`}>{block.phase}</span>
          <span className={`px-2 py-1 ${statusTone[block.status]}`}>{block.status}</span>
          {block.prio && <span className="px-2 py-1 text-[var(--ink)] ring-1 ring-inset ring-[var(--hairline-strong)]">Prioridade {block.prio.toLowerCase()}</span>}
          {block.href ? (
            <ArrowUpRight className="ml-auto h-5 w-5 text-[var(--ink-mute)] transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-[var(--blue)]" />
          ) : (
            <span className="t-caption ml-auto text-[var(--ink-mute)]">Sem tela ainda</span>
          )}
        </span>
      </span>
    </>
  );
  const className = "group grid gap-4 bg-white px-5 py-7 transition-colors duration-300 lg:grid-cols-12 lg:items-start lg:gap-6 lg:px-7";
  return block.href ? (
    <Link href={block.href} className={`${className} hover:bg-[var(--blue-tint)]`}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

export function Blocks() {
  const [pack, setPack] = useState<PackKey>("home");
  const current = packs.find((item) => item.key === pack) ?? packs[0];
  const list = blocksByPack[pack];

  return (
    <section id="blocos" aria-label="Bloco a bloco" className="soft section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Bloco a bloco." className="t-display" />
        <Reveal delay={0.15}>
          <p className="t-lead mt-6 max-w-2xl text-[var(--body)]">
            Os três pacotes do time, item por item: o que é, por que existe e o evento que vamos medir. Cada código abre a tela
            no protótipo.
          </p>
        </Reveal>

        <div className="mt-12">
          <PackTabs value={pack} onChange={setPack} count={(key) => blocksByPack[key].length} idPrefix="blocos-aba" panelId="blocos-painel" />
        </div>

        <div role="tabpanel" id="blocos-painel" aria-labelledby={`blocos-aba-${pack}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pack}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease }}
            >
              <p className="mt-8 max-w-3xl text-[16px] leading-relaxed text-[var(--body)]">
                <span className="font-semibold text-[var(--ink)]">
                  Pacote {current.number} · {current.codes} · {current.date}.
                </span>{" "}
                {current.lead}
              </p>
              <ol className="mt-8 flex flex-col gap-[2px]">
                {list.map((block, i) => (
                  <motion.li
                    key={block.code}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                    transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease }}
                  >
                    <BlockRow block={block} />
                  </motion.li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Conexões entre os pacotes
   ---------------------------------------------------------------------- */

const numberedConnections = (() => {
  let n = 0;
  return connections.map((group) => ({ ...group, items: group.items.map((item) => ({ ...item, n: ++n })) }));
})();

export function Connections() {
  return (
    <section id="conexoes" aria-label="Conexões entre os pacotes" className="paper section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Onde os pacotes se encostam." className="t-display" />
        <Reveal delay={0.15}>
          <p className="t-lead mt-6 max-w-3xl text-[var(--body)]">
            Lemos os três pacotes juntos, com o protótipo rodando. Quase tudo encaixa. Estes são os pontos em que um pacote
            depende do outro, ou em que dois pedem coisas diferentes. Nada aqui muda o escopo: são perguntas para fecharmos
            antes de codar.
          </p>
        </Reveal>

        <RevealGroup stagger={0.08} className="mt-14 grid gap-[2px] md:grid-cols-3">
          {suggestedOrder.map((item, i) => (
            <RevealItem key={item.step} className="night flex flex-col p-7 sm:p-9">
              <span className="t-spec text-[var(--blue-glow)]">Passo {i + 1}</span>
              <span className="t-title mt-5 block">{item.step}</span>
              <span className="mt-3 block text-[16px] leading-relaxed text-[var(--on-night-mute)]">{item.text}</span>
            </RevealItem>
          ))}
        </RevealGroup>

        {numberedConnections.map((group) => (
          <div key={group.tier} className="mt-20">
            <div className="flex flex-col gap-2 border-b border-[var(--ink)] pb-4 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
              <h3 className="t-title">{group.tier}</h3>
              <p className="text-[16px] text-[var(--body)]">{group.lead}</p>
            </div>
            <ol className="flex flex-col">
              {group.items.map((item) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                  transition={{ duration: 0.7, ease }}
                  className="grid gap-4 border-t border-[var(--hairline)] px-5 py-7 transition-colors duration-300 first:border-t-0 hover:bg-[var(--paper-2)] lg:grid-cols-12 lg:gap-6"
                >
                  <span className="t-num text-[clamp(1.5rem,2.2vw,2.125rem)] leading-none text-[var(--ink)] lg:col-span-1">
                    {String(item.n).padStart(2, "0")}
                  </span>
                  <span className="lg:col-span-4">
                    <span className="block text-[clamp(1.15rem,1.55vw,1.4rem)] leading-tight font-bold">{item.title}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {item.codes.map((code) => (
                        <CodeTag key={code} code={code} />
                      ))}
                    </span>
                  </span>
                  <span className="text-[16px] leading-relaxed text-[var(--body)] lg:col-span-3">
                    <span className="t-spec mb-1.5 block text-[var(--ink-mute)]">O que acontece</span>
                    {item.tension}
                  </span>
                  <span className="text-[16px] leading-relaxed text-[var(--ink)] lg:col-span-4">
                    <span className="t-spec mb-1.5 block text-[var(--ink)]">Sugestão</span>
                    {item.proposal}
                    {item.proto && (
                      <span className="mt-4 flex items-start gap-2.5 bg-[var(--success-tint)] px-3.5 py-2.5 text-[14px] leading-relaxed text-[var(--ink)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                        <span>
                          <span className="font-semibold text-[var(--success)]">No protótipo: </span>
                          {item.proto}
                        </span>
                      </span>
                    )}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        ))}

        <p className="mt-14 max-w-3xl border-t border-[var(--hairline)] pt-6 text-[14px] text-[var(--ink-mute)]">
          Conferimos as contas dos pacotes: 13 decisões no 02, 40 no 03 e 13 dos 15 itens do 03 na Fase 1. Bate tudo.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Princípios
   ---------------------------------------------------------------------- */

export function Principles() {
  return (
    <section id="principios" aria-label="Princípios de design" className="paper section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Cinco princípios." className="t-display" />
        <ul className="mt-14 flex flex-col border-b border-[var(--hairline)]">
          {principles.map((principle, i) => (
            <motion.li
              key={principle.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.04, ease }}
              className="grid gap-4 border-t border-[var(--hairline)] py-9 lg:grid-cols-12 lg:gap-6"
            >
              <h3 className="t-display text-[clamp(1.75rem,3vw,2.75rem)] lg:col-span-6">{principle.title}</h3>
              <p className="t-lead text-[var(--body)] lg:col-span-5 lg:col-start-8">{principle.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Qualidade e acessibilidade
   ---------------------------------------------------------------------- */

export function Quality() {
  return (
    <section id="qualidade" aria-label="Acessibilidade e qualidade" className="soft section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="O que já está pronto, e o que falta." className="t-display" />
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-10">
          <div>
            <h3 className="t-title flex items-baseline gap-3">
              No protótipo <span className="t-num font-normal text-[var(--ink-mute)]">{qualityDone.length}</span>
            </h3>
            <RevealGroup stagger={0.05} className="mt-6 flex flex-col gap-[2px]">
              {qualityDone.map((item) => (
                <RevealItem key={item} className="flex items-start gap-4 bg-white px-5 py-4 text-[16px] leading-snug text-[var(--ink)]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--success)] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <div>
            <h3 className="t-title flex items-baseline gap-3">
              Antes de ir ao ar <span className="t-num font-normal text-[var(--ink-mute)]">{qualityPending.length}</span>
            </h3>
            <RevealGroup stagger={0.05} className="mt-6 flex flex-col gap-[2px]">
              {qualityPending.map((item) => (
                <RevealItem key={item} className="flex items-start gap-4 bg-white px-5 py-4 text-[16px] leading-snug text-[var(--body)]">
                  <span aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-[var(--hairline-strong)]" />
                  {item}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Funil e métricas
   ---------------------------------------------------------------------- */

export function Funnels() {
  return (
    <section id="funil" aria-label="Funil e métricas" className="paper section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Como vamos medir." className="t-display" />
        <Reveal delay={0.15}>
          <p className="t-lead mt-6 max-w-3xl text-[var(--body)]">
            Cada frente vira um funil com eventos nomeados. Os números ficam “a medir” até o protótipo virar site; o clique no
            WhatsApp já é medido hoje pelo Vercel Analytics.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
          {funnels.map((funnel) => (
            <div key={funnel.front}>
              <h3 className="t-title border-b border-[var(--ink)] pb-4">{funnel.front}</h3>
              <ol className="flex flex-col">
                {funnel.steps.map((step, i) => {
                  const width = 100 - (i * 62) / Math.max(funnel.steps.length - 1, 1);
                  return (
                    <li key={step.label} className="border-b border-[var(--hairline)] py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-[16px] font-semibold">{step.label}</span>
                        <span className="t-caption text-[var(--ink-mute)]">a medir</span>
                      </div>
                      <div className="mt-2.5 h-2 bg-[var(--paper-2)]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1, ease }}
                          className="h-full origin-left bg-[var(--blue)]"
                          style={{ width: `${width}%`, opacity: 1 - i * 0.12 }}
                        />
                      </div>
                      <code className="mt-2.5 block font-mono text-[13px] text-[var(--ink-mute)]">{step.event}</code>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[14px] text-[var(--ink-mute)]">A largura das barras ilustra o formato de funil; não é dado medido.</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Fases e decisões (com marcação para usar na reunião)
   ---------------------------------------------------------------------- */

const countItems = (key: PackKey) => decisionsByPack[key].reduce((sum, group) => sum + group.items.length, 0);
const totalDecisions = packs.reduce((sum, pack) => sum + countItems(pack.key), 0);

const itemText = (item: DecisionItem) => (typeof item === "string" ? item : item.text);

function PhaseList({ items }: { items: Block[] }) {
  return (
    <div className="mt-8 flex flex-col gap-7">
      {packs.map((pack) => {
        const inPack = items.filter((block) => blocksByPack[pack.key].includes(block));
        if (!inPack.length) return null;
        return (
          <div key={pack.key}>
            <p className="t-spec border-b border-[var(--hairline)] pb-2 text-[var(--ink-mute)]">
              Pacote {pack.number} · {pack.label}
            </p>
            <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {inPack.map((block) => (
                <li key={block.code} className="text-[16px] leading-snug text-[var(--body)]">
                  <span className="t-num mr-2 text-[var(--ink)]">{block.code}</span>
                  {block.title}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function Phases() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [pack, setPack] = useState<PackKey>("home");

  useEffect(() => {
    // Marcações guardadas no navegador de quem apresenta.
    const frame = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("proto-ux-decisoes");
        if (saved) setDone(JSON.parse(saved));
      } catch {
        /* sem marcações salvas */
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = (id: string) => {
    setDone((current) => {
      const next = { ...current, [id]: !current[id] };
      window.localStorage.setItem("proto-ux-decisoes", JSON.stringify(next));
      return next;
    });
  };

  const decidedIn = (key: PackKey) =>
    decisionsByPack[key].reduce((sum, group) => sum + group.items.filter((_, i) => done[`${group.fe}-${i}`]).length, 0);
  const decided = packs.reduce((sum, item) => sum + decidedIn(item.key), 0);

  return (
    <section id="fases" aria-label="Fases e decisões" className="soft section-y relative scroll-mt-16">
      <div className="container-p">
        <WordReveal as="h2" text="Fases e decisões em aberto." className="t-display" />

        <div className="mt-14 grid gap-[2px] lg:grid-cols-12">
          <div className="bg-white p-6 sm:p-10 lg:col-span-7">
            <p className="flex items-baseline gap-4">
              <Odometer value={String(phase1.length)} className="text-[clamp(3rem,4.6vw,4.25rem)] leading-none text-[var(--ink)]" />
              <span className="t-title">itens na Fase 1</span>
            </p>
            <PhaseList items={phase1} />
          </div>
          <div className="bg-white p-6 sm:p-10 lg:col-span-5">
            <p className="flex items-baseline gap-4">
              <Odometer value={String(phase2.length)} className="text-[clamp(3rem,4.6vw,4.25rem)] leading-none text-[var(--ink)]" />
              <span className="t-title">itens na Fase 2</span>
            </p>
            <PhaseList items={phase2} />
            <p className="mt-8 border-t border-[var(--hairline)] pt-5 text-[15px] leading-relaxed text-[var(--body)]">
              Dependem de parceiros, de lojistas ou de um serviço contratado, como a consulta de placa. No FE-01, só o slide
              de vender entra na Fase 1; Lojista e Serviços levam à lista de espera até lá.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="t-title">{totalDecisions} decisões para fecharmos</h3>
            <p className="mt-3 max-w-xl text-[16px] text-[var(--body)]">
              Marque durante a reunião o que for decidido. Fica salvo neste navegador. Quem decide cada ponto: a definir.
            </p>
          </div>
          <div className="w-full max-w-sm">
            <p className="flex items-baseline justify-between">
              <span className="t-num text-[28px]">
                {decided} <span className="font-normal text-[var(--ink-mute)]">de {totalDecisions}</span>
              </span>
              <span className="t-spec text-[var(--ink-mute)]">decididas</span>
            </p>
            <div className="mt-3 h-1 bg-[var(--hairline-strong)]">
              <motion.div
                className="h-full origin-left bg-[var(--blue)]"
                animate={{ scaleX: decided / totalDecisions }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <PackTabs
            value={pack}
            onChange={setPack}
            count={(key) => `${decidedIn(key)}/${countItems(key)}`}
            idPrefix="decisoes-aba"
            panelId="decisoes-painel"
          />
        </div>

        <div role="tabpanel" id="decisoes-painel" aria-labelledby={`decisoes-aba-${pack}`} className="mt-8 grid gap-[2px] md:grid-cols-2 xl:grid-cols-3">
          {decisionsByPack[pack].map((group) => (
            <div key={group.fe} className="bg-white p-6">
              <p className="flex items-baseline gap-3 border-b border-[var(--hairline)] pb-4">
                <span className="t-num text-[18px] text-[var(--ink)]">{group.fe}</span>
                <span className="text-[17px] font-semibold">{group.title}</span>
              </p>
              <ul className="mt-3 flex flex-col">
                {group.items.map((item, i) => {
                  const id = `${group.fe}-${i}`;
                  const checked = !!done[id];
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggle(id)}
                        className="flex w-full items-start gap-3 px-2 py-2.5 text-left text-[16px] leading-snug transition-colors hover:bg-[var(--paper-2)]"
                      >
                        <motion.span
                          animate={{ scale: checked ? [1, 1.15, 1] : 1 }}
                          transition={{ duration: 0.3 }}
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-colors ${
                            checked ? "border-[var(--blue)] bg-[var(--blue)] text-white" : "border-[#8f8f8f] bg-white"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </motion.span>
                        <span>
                          <span className={checked ? "text-[var(--ink-mute)] line-through" : "text-[var(--ink)]"}>{itemText(item)}</span>
                          {typeof item !== "string" && (
                            <span className="mt-1.5 block text-[14px] text-[var(--success)]">
                              <span className="font-semibold">No protótipo:</span> {item.proto}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Fecho
   ---------------------------------------------------------------------- */

export function Closing() {
  return (
    <section aria-label="Fecho" className="night relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- arquivo estático do protótipo, sem versões em /_img */}
        <img src="/prototipo/sp-noite.jpg" alt="" className="h-full w-full object-cover object-bottom opacity-40" />
        {/* Véu neutro sobre a foto, só para a leitura. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--night)_0%,rgb(26_33_41/0.55)_50%,var(--night)_100%)]" />
      </div>
      <div className="container-p relative z-[2] flex min-h-[70svh] flex-col items-start justify-center py-28">
        <WordReveal as="h2" text="Seu carro no fluxo certo." className="t-mega max-w-[13ch]" />
        <Reveal delay={0.3} className="mt-12 flex flex-wrap gap-3">
          <PillLink href="/prototipo" tone="white">
            Ver o protótipo
          </PillLink>
          <PillLink href="/prototipo/catalogo" tone="ghost-night">
            Catálogo
          </PillLink>
          <PillLink href="/prototipo/vender" tone="ghost-night">
            Cadastrar carro
          </PillLink>
          <PillLink href="/prototipo/servicos" tone="ghost-night">
            Serviços
          </PillLink>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   Trilho de seções (desktop): traços retos à direita, o atual alongado.
   ---------------------------------------------------------------------- */

export function SectionRail() {
  const [current, setCurrent] = useState<string>(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Seções da análise"
      className="pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 mix-blend-difference xl:block"
    >
      <ul className="pointer-events-auto flex flex-col items-end gap-3">
        {sections.map((section) => {
          const active = current === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={active ? "true" : undefined}
                className="group flex items-center gap-3 py-0.5 text-white"
              >
                {/* O nome só aparece ao passar o mouse ou no foco: fixo, ele cobria o texto das seções em telas de 1440 px. */}
                <span aria-hidden="true" className="invisible text-[13px] font-medium group-hover:visible group-focus-visible:visible">
                  {section.label}
                </span>
                <span className={`block h-[3px] bg-white transition-[width,opacity] duration-500 ${active ? "w-8 opacity-100" : "w-3 opacity-60"}`} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
