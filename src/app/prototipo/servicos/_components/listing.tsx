"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import Image from "@/components/image";

import type { Service, ServiceCategory } from "../../_data/services";
import { FeTag, useProto } from "../../_components/shell";
import { ChevronDown, Close, Search, ServiceGlyph } from "../../_components/icons";
import { ease, WordReveal } from "../../_components/motion";
import { PillButton } from "../../_components/ui";
import { ServiceCard } from "./service-card";

export interface ListingState {
  categoria: string;
  cidade: string;
  ordem: "relevancia" | "menor-preco" | "nome";
  q: string;
}

const PAGE = 8;
const MORE = 4;

const norm = (value: string) => value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function toQuery(state: ListingState): string {
  const qs = new URLSearchParams();
  if (state.categoria) qs.set("categoria", state.categoria);
  if (state.cidade) qs.set("cidade", state.cidade);
  if (state.ordem !== "relevancia") qs.set("ordem", state.ordem);
  if (state.q.trim()) qs.set("q", state.q.trim());
  return qs.toString();
}

const nightSelect =
  "min-h-12 appearance-none border border-[var(--on-night-line)] bg-[var(--night-2)] py-3 pr-11 pl-4 text-[15px] font-medium text-[var(--on-night)] outline-none transition-colors hover:border-white focus-visible:border-white focus-visible:outline-1 focus-visible:outline-white focus-visible:-outline-offset-2 [&>option]:bg-white [&>option]:text-[var(--ink)]";

/** Quem pode ser parceiro (eram as palavras do letreiro da v2). */
const partnerKinds = ["Oficinas", "Lava-rápidos", "Despachantes", "Blindadoras", "Funilarias"];

/**
 * FE-12 — listagem de serviços (v3 "Precisão").
 * Faixa escura com título, busca, categorias e filtros; grade de cartões na
 * tela branca; convite para parceiros na faixa suave. Filtros vivem na URL.
 */
export function Listing({
  initial,
  services,
  categories,
}: {
  initial: ListingState;
  services: Service[];
  categories: ServiceCategory[];
}) {
  const router = useRouter();
  const { openWaitlist } = useProto();
  const [state, setState] = useState<ListingState>(initial);
  const [visible, setVisible] = useState(PAGE);
  const searchId = useId();
  const cityId = useId();
  const sortId = useId();
  const firstRender = useRef(true);

  const cities = useMemo(() => [...new Set(services.map((s) => s.city))].sort((a, b) => a.localeCompare(b, "pt-BR")), [services]);
  const categoryBySlug = useMemo(() => new Map(categories.map((c) => [c.slug, c])), [categories]);

  const update = (patch: Partial<ListingState>) => {
    setState((current) => ({ ...current, ...patch }));
    setVisible(PAGE);
  };

  // Filtros na URL, sem rolar a página; a digitação espera um instante.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      const qs = toQuery(state);
      router.replace(`/prototipo/servicos${qs ? `?${qs}` : ""}`, { scroll: false });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [state, router]);

  const filtered = useMemo(() => {
    const q = norm(state.q);
    const list = services.filter((service) => {
      if (state.categoria && service.category !== state.categoria) return false;
      if (state.cidade && service.city !== state.cidade) return false;
      if (q) {
        const haystack = norm(
          `${service.title} ${service.partner} ${categoryBySlug.get(service.category)?.label ?? ""} ${service.city}`,
        );
        if (!q.split(/\s+/).every((term) => haystack.includes(term))) return false;
      }
      return true;
    });
    if (state.ordem === "menor-preco") return [...list].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (state.ordem === "nome") return [...list].sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
    return list;
  }, [services, state, categoryBySlug]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;
  const hasFilters = Boolean(state.categoria || state.cidade || state.q.trim());
  const clear = () => update({ categoria: "", cidade: "", q: "", ordem: "relevancia" });
  const activeCategory = state.categoria ? categoryBySlug.get(state.categoria) : undefined;

  const chips = [{ slug: "", label: "Todos", icon: null as ServiceCategory["icon"] | null }].concat(
    categories.map((c) => ({ slug: c.slug, label: c.label, icon: c.icon })),
  );

  return (
    <>
      {/* ---------------------------------------------------------------
          Faixa noturna: título, busca, categorias e filtros
          ------------------------------------------------------------ */}
      <section className="night relative overflow-hidden pt-[calc(4rem+3rem)] pb-12 sm:pt-[calc(4rem+4.5rem)] sm:pb-16">
        <FeTag
          code="FE-12"
          title="Serviços: página de listagem"
          phase="Fase 2"
          className="top-[calc(4rem+0.75rem)] left-4 sm:left-8"
        />

        <div className="container-p relative z-[2] lg:grid lg:grid-cols-12 lg:gap-x-10">
          <div className="min-w-0 lg:col-span-7">
            <nav aria-label="Você está em" className="text-[14px] text-[var(--on-night-mute)]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/prototipo" className="transition-colors hover:text-white">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page" className="text-white">
                  Serviços
                </li>
              </ol>
            </nav>

            <div className="mt-6 max-w-[62rem]">
              <WordReveal
                as="h1"
                inView={false}
                text="Serviços para o seu carro"
                className="t-display text-[clamp(2.5rem,4.6vw,4.5rem)]"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease }}
                className="t-lead mt-6 max-w-xl text-[var(--on-night-mute)]"
              >
                Parceiros avaliados pela AutosFlow. Peça um orçamento sem compromisso e receba a resposta no WhatsApp.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease }}
              className="mt-10 max-w-3xl"
            >
              <label htmlFor={searchId} className="sr-only">
                Buscar serviço
              </label>
              <div className="relative flex h-16 items-center bg-white text-[var(--ink)] outline-offset-2 focus-within:outline-2 focus-within:outline-white">
                <Search className="pointer-events-none absolute left-5 h-5 w-5 text-[var(--ink-mute)] sm:left-6" />
                <input
                  id={searchId}
                  type="search"
                  value={state.q}
                  onChange={(event) => update({ q: event.target.value })}
                  placeholder="Lavagem, revisão, transferência…"
                  autoComplete="off"
                  className="h-full w-full bg-transparent pr-14 pl-13 text-[16px] font-medium outline-none placeholder:font-light placeholder:text-[var(--ink-mute)] sm:pl-15 sm:text-[18px] [&::-webkit-search-cancel-button]:hidden"
                />
                <AnimatePresence>
                  {state.q && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      onClick={() => update({ q: "" })}
                      aria-label="Limpar busca"
                      className="absolute right-2 grid h-12 w-12 place-items-center text-[var(--ink-mute)] transition-colors hover:text-[var(--ink)]"
                    >
                      <Close className="h-4.5 w-4.5" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <div
              role="group"
              aria-label="Categorias"
              className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {chips.map((chip, index) => {
                const active = state.categoria === chip.slug;
                return (
                  <motion.button
                    key={chip.slug || "todos"}
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ categoria: chip.slug })}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.05, ease }}
                    className={`relative flex min-h-11 shrink-0 items-center gap-2 border px-4 text-[15px] font-medium transition-colors ${
                      active
                        ? "border-white text-[var(--ink)]"
                        : "border-[var(--on-night-line)] text-[var(--on-night)] hover:border-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="svc-chip"
                        className="absolute inset-0 bg-white"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {chip.icon && <ServiceGlyph icon={chip.icon} className="h-[18px] w-[18px]" />}
                      {chip.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* A foto da categoria escolhida, à direita, troca com o filtro. */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative mt-11 hidden min-h-80 self-stretch overflow-hidden bg-[var(--night-2)] lg:col-span-5 lg:block"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={activeCategory?.cover ?? "todos"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={activeCategory?.cover ?? "/imagens/prototipo/hero-servicos.jpg"}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1440px) 520px, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:col-span-12">
            <p aria-live="polite" className="flex items-baseline gap-3">
              <span className="t-num text-[clamp(2.6rem,4.4vw,4rem)] leading-none text-white">{filtered.length}</span>
              <span className="text-[17px] text-[var(--on-night-mute)]">
                {filtered.length === 1 ? "serviço encontrado" : "serviços encontrados"}
                {state.cidade ? ` em ${state.cidade}` : ""}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <label htmlFor={cityId} className="sr-only">
                  Cidade
                </label>
                <select
                  id={cityId}
                  value={state.cidade}
                  onChange={(event) => update({ cidade: event.target.value })}
                  className={nightSelect}
                >
                  <option value="">Todas as cidades</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4.5 w-4.5 -translate-y-1/2 text-white/70" />
              </div>
              <div className="relative">
                <label htmlFor={sortId} className="sr-only">
                  Ordenar por
                </label>
                <select
                  id={sortId}
                  value={state.ordem}
                  onChange={(event) =>
                    setState((current) => ({ ...current, ordem: event.target.value as ListingState["ordem"] }))
                  }
                  className={nightSelect}
                >
                  <option value="relevancia">Mais relevantes</option>
                  <option value="menor-preco">Menor preço</option>
                  <option value="nome">Nome (A a Z)</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4.5 w-4.5 -translate-y-1/2 text-white/70" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Grade editorial no papel
          ------------------------------------------------------------ */}
      <section aria-labelledby="resultados" className="paper pt-14 pb-24 sm:pt-20 sm:pb-28">
        <div className="container-p">
          <h2 id="resultados" className="sr-only">
            Resultados
          </h2>

          {filtered.length > 0 ? (
            <motion.ul layout className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={true}>
                {shown.map((service, index) => (
                  <motion.li
                    key={service.slug}
                    layout
                    initial={{ opacity: 0, y: 40, clipPath: "inset(30% 0% 0% 0%)" }}
                    animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.8, delay: Math.min(index, 8) * 0.06, ease }}
                  >
                    <ServiceCard service={service} category={categoryBySlug.get(service.category)} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="grid gap-10 py-6 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <p className="t-display">Nada por aqui ainda.</p>
                <p className="t-lead mt-6 max-w-xl text-[var(--body)]">
                  Ainda não temos parceiros nessa busca. Tente outra categoria ou cidade. Se você oferece esse serviço, vem ser
                  parceiro da AutosFlow.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-self-end">
                <PillButton tone="ink" onClick={clear}>
                  Limpar filtros
                </PillButton>
                <PillButton tone="ghost-paper" onClick={() => openWaitlist("parceiro")}>
                  Quero ser parceiro
                </PillButton>
              </div>
            </motion.div>
          )}

          {(remaining > 0 || (hasFilters && filtered.length > 0)) && (
            <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
              {remaining > 0 && (
                <PillButton tone="ghost-paper" onClick={() => setVisible((v) => v + MORE)}>
                  Carregar mais <span className="font-normal text-[var(--ink-mute)]">+{Math.min(MORE, remaining)}</span>
                </PillButton>
              )}
              {hasFilters && filtered.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="px-5 py-3 text-[15px] font-semibold text-[var(--ink)] underline-offset-4 hover:underline"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Convite para parceiros, na faixa suave: o título à esquerda, quem
          pode ser parceiro em lista de linhas à direita
          ------------------------------------------------------------ */}
      <section aria-label="Seja um parceiro" className="soft section-y">
        <div className="container-p grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <WordReveal as="h2" text="Quer oferecer seus serviços?" className="t-display" />
            <p className="t-lead mt-5 max-w-xl text-[var(--body)]">
              Cadastre sua oficina, lava-rápido ou despachante. Quem compra e vende carro na AutosFlow passa a encontrar você.
            </p>
            <div className="mt-9">
              <PillButton tone="blue" onClick={() => openWaitlist("parceiro")}>
                Quero ser parceiro
              </PillButton>
            </div>
          </div>
          <ul className="border-t border-[var(--hairline-strong)] lg:col-span-5 lg:col-start-8">
            {partnerKinds.map((kind, index) => (
              <motion.li
                key={kind}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease }}
                className="t-title border-b border-[var(--hairline-strong)] py-5"
              >
                {kind}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
