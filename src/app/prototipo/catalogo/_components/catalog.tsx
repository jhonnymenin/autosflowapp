"use client";

/**
 * Catálogo de veículos (pacote 02 do Lee, CAT-01 a CAT-06), com o estoque
 * real e o visual "Fluxo" (DESIGN.md).
 *
 * Faixa noturna: busca em texto livre que preenche os filtros (CAT-01).
 * Papel: coluna de filtros (gaveta no celular), contagem, ordenação, chips,
 * grade de cards (CAT-05), "Carregar mais" e "Talvez você se interesse"
 * (CAT-04). Estados de carregamento, vazio e erro (CAT-06).
 * Tudo na URL, com o vocabulário do DESIGN.md.
 */
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import Image from "@/components/image";

import type { ProtoCar } from "../../_lib/types";
import { ArrowRight, ChevronDown, Close, Search } from "../../_components/icons";
import { ease, WordReveal } from "../../_components/motion";
import { FeTag, useProto } from "../../_components/shell";
import { PillButton } from "../../_components/ui";
import { VehicleCard, VehicleCardSkeleton } from "../../_components/vehicle-card";
import {
  activeChips,
  EMPTY,
  fromParams,
  matches,
  ORDENS,
  PAGE_SIZE,
  readableSearch,
  related,
  RELATED_CONFIG,
  removeChip,
  sidebarCount,
  sortCars,
  toQuery,
  understand,
  type ActiveChip,
  type Filters,
  type FromText,
  type Ordem,
} from "../_lib/filters";
import { clearRecentSearches, rememberSearch, useRecentSearches } from "../_lib/recent";
import { FilterDrawer, FilterPanel } from "./filter-panel";

/** "Experimente:" — duas frases que batem com o estoque e duas do material do Lee. */
const EXAMPLES = ["suv automático até 130 mil", "tracker 2024", "civic ex 2017 até 100 mil", "hatch flex até 60 mil"];

const grid = "grid grid-cols-[repeat(auto-fill,minmax(min(100%,17.5rem),1fr))] gap-x-6 gap-y-12";

export function Catalog({ cars, initialQuery, cover }: { cars: ProtoCar[]; initialQuery: string; cover: string }) {
  const router = useRouter();
  const { toast } = useProto();
  const recent = useRecentSearches();

  const [boot] = useState(() => fromParams(new URLSearchParams(initialQuery), cars));
  const [filters, setFilters] = useState<Filters>(boot.filters);
  const [fromText, setFromText] = useState<FromText | null>(boot.fromText ?? null);
  const [text, setText] = useState(boot.fromText?.text ?? boot.filters.q);
  // Os carros já vêm do servidor, no HTML (bom para o Google): sem esqueleto na
  // primeira pintura. O esqueleto do CAT-06 aparece a cada troca de filtro.
  const booting = false;
  const [refreshing, setRefreshing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [focusAt, setFocusAt] = useState<number | null>(null);
  const refreshTimer = useRef<number | null>(null);
  const lastQuery = useRef(toQuery(boot.filters));
  const searchId = useId();
  const sortId = useId();
  const resultsRef = useRef<HTMLDivElement>(null);

  // CAT-06 · carregando: esqueleto breve a cada troca de filtro.
  useEffect(
    () => () => {
      if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    },
    [],
  );

  const pulse = useCallback(() => {
    setRefreshing(true);
    if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => setRefreshing(false), 320);
  }, []);

  const apply = useCallback(
    (next: Filters | ((current: Filters) => Filters)) => {
      setFilters(next);
      pulse();
    },
    [pulse],
  );
  const patch = useCallback((p: Partial<Filters>) => apply((current) => ({ ...current, ...p, pagina: 1 })), [apply]);
  const closeDrawer = useCallback(() => setDrawer(false), []);

  // Filtros, ordem e página na URL, sem rolar a página.
  useEffect(() => {
    const qs = toQuery(filters);
    if (qs === lastQuery.current) return;
    const timer = window.setTimeout(() => {
      lastQuery.current = qs;
      router.replace(`/prototipo/catalogo${qs ? `?${qs}` : ""}`, {
        scroll: false,
      });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [filters, router]);

  // CAT-06 · buscas recentes legíveis, só neste navegador.
  useEffect(() => {
    const base = { ...filters, ordem: "relevancia" as Ordem, pagina: 1 };
    const label = readableSearch(base, cars);
    if (!label) return;
    const timer = window.setTimeout(() => rememberSearch({ label, query: toQuery(base) }), 1500);
    return () => window.clearTimeout(timer);
  }, [filters, cars]);

  const results = useMemo(
    () =>
      sortCars(
        cars.filter((car) => matches(car, filters)),
        filters.ordem,
      ),
    [cars, filters],
  );
  const chips = useMemo(() => activeChips(filters, cars), [filters, cars]);
  const shown = results.slice(0, filters.pagina * PAGE_SIZE);
  const remaining = results.length - shown.length;
  const activeCount = sidebarCount(filters, cars);
  const suggestions = useMemo(
    () => (chips.length > 0 && results.length <= RELATED_CONFIG.showWhenAtMost ? related(cars, results, filters) : []),
    [cars, results, filters, chips.length],
  );
  const loading = booting || refreshing;
  const understoodChips = fromText ? chips.filter((chip) => fromText.ids.includes(chip.id)) : [];

  const search = (value: string) => {
    const sentence = value.trim();
    setText(value);
    if (!sentence) {
      setFromText(null);
      patch({ q: "" });
      return;
    }
    const result = understand(sentence, filters, cars);
    setFromText(result.fromText);
    apply(result.filters);
  };

  const clearAll = () => {
    apply({ ...EMPTY, ordem: filters.ordem });
    setFromText(null);
    setText("");
  };

  const remove = (chip: ActiveChip) => {
    apply((current) => removeChip(current, chip.id));
    if (chip.id === "q") setText("");
  };

  return (
    <>
      {/* ---------------------------------------------------------------
          Faixa noturna: título e busca em texto livre (CAT-01)
          ------------------------------------------------------------ */}
      <section className="night grain relative overflow-hidden pt-[calc(4.75rem+2.5rem)] pb-12 sm:pt-[calc(4.75rem+4rem)] sm:pb-16">
        <FeTag
          code="CAT-01"
          title="Busca em cascata: marca, modelo e versão"
          className="top-[calc(4.75rem+0.75rem)] left-4 sm:left-8"
        />

        <motion.div
          aria-hidden="true"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[58%]"
        >
          <Image src={cover} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--night)_0%,rgb(5_8_15/0.88)_32%,rgb(5_8_15/0.5)_70%,rgb(5_8_15/0.65)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,var(--night),transparent)]" />
        </motion.div>

        <div className="container-p relative z-[2]">
          <nav aria-label="Você está em" className="text-[14px] text-[var(--on-night-mute)]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/prototipo" className="transition-colors hover:text-white">
                  Início
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-white">
                Catálogo
              </li>
            </ol>
          </nav>

          <div className="mt-5 max-w-[60rem]">
            <WordReveal
              as="h1"
              inView={false}
              text="Catálogo de veículos"
              className="t-display text-[clamp(2.6rem,6.2vw,6.4rem)]"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease }}
              className="t-lead mt-5 max-w-xl text-[var(--on-night-mute)]"
            >
              {cars.length} carros à venda em {cars[0]?.city ?? "São Paulo"}. Escreva do seu jeito, como falaria com o vendedor,
              ou use os filtros.
            </motion.p>
          </div>

          <motion.form
            role="search"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            onSubmit={(event) => {
              event.preventDefault();
              search(text);
            }}
            className="mt-9 max-w-3xl"
          >
            <label htmlFor={searchId} className="sr-only">
              Buscar carro em texto livre
            </label>
            <div className="relative flex h-16 items-center rounded-full bg-white text-[var(--ink)] ring-[var(--blue-glow)] transition-shadow focus-within:ring-4">
              <Search className="pointer-events-none absolute left-5 h-6 w-6 text-[var(--blue)] sm:left-6" />
              <input
                id={searchId}
                type="search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Ex.: SUV até 130 mil"
                autoComplete="off"
                enterKeyHint="search"
                className={`h-full w-full min-w-0 rounded-full bg-transparent pl-14 text-[16px] font-medium sm:pl-16 sm:text-[18px] ${text ? "pr-40" : "pr-28"} outline-none placeholder:text-[var(--ink-mute)] [&::-webkit-search-cancel-button]:hidden`}
              />
              <div className="absolute right-2 flex items-center gap-1.5">
                <AnimatePresence>
                  {text && (
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      onClick={() => search("")}
                      aria-label="Limpar busca"
                      className="grid h-10 w-10 place-items-center rounded-full bg-[var(--paper-3)] text-[var(--ink)]"
                    >
                      <Close className="h-4 w-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
                <button
                  type="submit"
                  className="h-12 rounded-full bg-[var(--blue)] px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[var(--ink)]"
                >
                  Buscar
                </button>
              </div>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-5 flex max-w-4xl flex-wrap items-center gap-2 text-[14.5px]"
          >
            <span className="mr-1 text-[var(--on-night-mute)]">Experimente:</span>
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => search(example)}
                className="rounded-full bg-white/[0.08] px-4 py-2 font-medium text-[var(--on-night)] transition-colors hover:bg-white/[0.16]"
              >
                {example}
              </button>
            ))}
          </motion.div>

          {/* "Entendemos:" — chips removíveis, descartes e queda para o texto. */}
          <div aria-live="polite" className="max-w-4xl">
            <AnimatePresence initial={false}>
              {fromText && (understoodChips.length > 0 || fromText.discarded.length > 0) && (
                <motion.div
                  key={fromText.text}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 rounded-[18px] bg-white/[0.06] p-4 sm:p-5">
                    {understoodChips.some((chip) => chip.id !== "q") ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="mr-1 text-[15px] font-semibold text-white">Entendemos:</span>
                        <ChipList chips={understoodChips.filter((chip) => chip.id !== "q")} onRemove={remove} tone="night" />
                      </div>
                    ) : (
                      <p className="text-[15px] text-white">
                        Não reconhecemos filtros nessa frase, então buscamos pelo texto
                        {filters.q ? (
                          <>
                            {" "}
                            <b>“{filters.q}”</b>
                          </>
                        ) : null}
                        .
                      </p>
                    )}
                    {understoodChips.some((chip) => chip.id === "q") && understoodChips.some((chip) => chip.id !== "q") && (
                      <p className="mt-3 text-[14.5px] text-[var(--on-night-mute)]">
                        O resto da frase virou busca por texto: <b className="text-white">“{filters.q}”</b>.
                      </p>
                    )}
                    {fromText.discarded.length > 0 && (
                      <p className="mt-3 text-[14.5px] text-[var(--on-night-mute)]">
                        Não temos <b className="text-white">{fromText.discarded.join(" nem ")}</b> no estoque agora, então ficou
                        de fora da busca.
                      </p>
                    )}
                    {understoodChips.some((chip) => chip.id !== "q") && (
                      <p className="mt-3 text-[14.5px] text-[var(--on-night-mute)]">
                        Os filtros já vieram preenchidos. É só ajustar.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CAT-06 · buscas recentes (só neste navegador). */}
          {recent.length > 0 && (
            <div className="mt-6 flex max-w-4xl flex-wrap items-center gap-2 text-[14px]">
              <span className="mr-1 text-[var(--on-night-mute)]">Buscas recentes:</span>
              {recent.slice(0, 4).map((item) => (
                <button
                  key={item.query}
                  type="button"
                  onClick={() => {
                    apply(fromParams(new URLSearchParams(item.query), cars).filters);
                    setFromText(null);
                    setText("");
                  }}
                  className="max-w-[22rem] truncate rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[var(--on-night)] transition-colors hover:bg-white/[0.16]"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  clearRecentSearches();
                  toast("Buscas recentes apagadas deste navegador.");
                }}
                className="px-2 py-1.5 font-semibold text-[var(--on-night-mute)] underline underline-offset-4 transition-colors hover:text-white"
              >
                Limpar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ---------------------------------------------------------------
          Papel: filtros + resultados
          ------------------------------------------------------------ */}
      <section aria-labelledby="resultados-titulo" className="paper relative pt-10 pb-28 sm:pt-14 sm:pb-36">
        <div className="container-p lg:grid lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[20rem_minmax(0,1fr)] xl:gap-14">
          <aside aria-label="Filtros" className="hidden lg:block">
            <div
              data-lenis-prevent
              className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto overscroll-contain pr-1 pb-8 [scrollbar-width:thin]"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-[20px] font-bold tracking-[-0.02em]">Filtros</h2>
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[14px] font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
                  >
                    Limpar tudo
                  </button>
                )}
              </div>
              <FilterPanel cars={cars} filters={filters} onPatch={patch} />
            </div>
          </aside>

          <div ref={resultsRef} className="min-w-0 scroll-mt-24">
            <h2 id="resultados-titulo" className="sr-only">
              Resultados
            </h2>

            {/* Contagem, ordenação e gaveta do celular (CAT-06, CAT-03). */}
            <div className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <FeTag code="CAT-06" title="Acabamento: estados, textos e navegação" status="Proposta" className="-top-8 left-0" />
              <p role="status" aria-atomic="true" className="flex items-baseline gap-2.5">
                {booting ? (
                  <span className="text-[17px] text-[var(--ink-mute)]">Carregando veículos…</span>
                ) : failed ? (
                  <span className="text-[17px] text-[var(--ink-mute)]">Não foi possível carregar os veículos.</span>
                ) : (
                  <>
                    <span className="t-num text-[clamp(2rem,3.4vw,3rem)] leading-none">{results.length}</span>
                    <span className="text-[17px] text-[var(--ink-mute)]">
                      {results.length === 1 ? "veículo encontrado" : "veículos encontrados"}
                    </span>
                  </>
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawer(true)}
                  aria-haspopup="dialog"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[15px] font-semibold text-white lg:hidden"
                >
                  Filtros{activeCount > 0 ? ` (${activeCount})` : ""}
                </button>
                <div className="relative">
                  <label htmlFor={sortId} className="sr-only">
                    Ordenar por
                  </label>
                  <select
                    id={sortId}
                    value={filters.ordem}
                    onChange={(event) =>
                      apply((current) => ({
                        ...current,
                        ordem: event.target.value as Ordem,
                        pagina: 1,
                      }))
                    }
                    className="h-12 appearance-none rounded-full bg-white pr-11 pl-5 text-[15px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue)]"
                  >
                    {ORDENS.map((ordem) => (
                      <option key={ordem.value} value={ordem.value}>
                        {ordem.value === "relevancia" ? "Ordenar: Relevância" : ordem.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2" />
                </div>
                <button
                  type="button"
                  aria-pressed={failed}
                  onClick={() => {
                    setFailed((value) => !value);
                    pulse();
                  }}
                  title="Controle do protótipo: mostra o estado de erro"
                  className="h-12 rounded-full bg-[var(--paper-3)] px-4 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:bg-[#d3d3ce] aria-pressed:bg-[#c2410c] aria-pressed:text-white"
                >
                  Simular erro (protótipo)
                </button>
              </div>
            </div>

            <p className="mt-3 text-[14px] text-[var(--ink-mute)]">Protótipo: as notas de laudo são de exemplo. A nota real vem da vistoria.</p>

            {/* Chips dos filtros ativos (CAT-03). Sem resultado, eles vão para o aviso. */}
            {chips.length > 0 && results.length > 0 && !failed && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <ChipList chips={chips} onRemove={remove} tone="paper" />
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-1 px-2 py-1.5 text-[14px] font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
                >
                  Limpar tudo
                </button>
              </div>
            )}

            <div className="relative mt-10">
              <FeTag code="CAT-05" title="Card da listagem: selos, placa mascarada e botão" className="-top-7 left-0" />
              {failed ? (
                <ErrorState
                  onRetry={() => {
                    setFailed(false);
                    pulse();
                  }}
                />
              ) : loading ? (
                <ul className={grid} aria-label="Carregando veículos">
                  {Array.from(
                    {
                      length: Math.max(3, Math.min(PAGE_SIZE, shown.length || 3)),
                    },
                    (_, i) => (
                      <li key={i}>
                        <VehicleCardSkeleton />
                      </li>
                    ),
                  )}
                </ul>
              ) : results.length === 0 ? (
                <EmptyState
                  chips={chips}
                  onRemove={remove}
                  onClear={clearAll}
                  onAlert={() => toast("Alerta criado (protótipo): avisaríamos no WhatsApp quando entrar um carro assim.")}
                />
              ) : (
                <>
                  <ul className={grid}>
                    {shown.map((car, i) => (
                      <motion.li
                        key={car.slug}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: Math.min(i % PAGE_SIZE, 5) * 0.05,
                          ease,
                        }}
                      >
                        <VehicleCard
                          car={car}
                          priority={i < 3}
                          linkRef={
                            i === focusAt
                              ? (element) => {
                                  if (element) {
                                    element.focus();
                                    setFocusAt(null);
                                  }
                                }
                              : undefined
                          }
                        />
                      </motion.li>
                    ))}
                  </ul>

                  {results.length > PAGE_SIZE && (
                    <div className="mt-14 flex flex-col items-center gap-3 text-center">
                      <p className="text-[15px] text-[var(--ink-mute)]">
                        Mostrando <b className="text-[var(--ink)]">{shown.length}</b> de {results.length}
                      </p>
                      {remaining > 0 && (
                        <PillButton
                          tone="ink"
                          size="md"
                          magnetic={false}
                          onClick={() => {
                            setFocusAt(shown.length);
                            setFilters((current) => ({
                              ...current,
                              pagina: current.pagina + 1,
                            }));
                          }}
                        >
                          Carregar mais ({remaining} {remaining === 1 ? "restante" : "restantes"})
                        </PillButton>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* CAT-04 · Talvez você se interesse */}
            {!failed && !loading && suggestions.length > 0 && (
              <section
                aria-labelledby="sugestoes-titulo"
                className={`relative border-t-2 border-dashed border-[rgb(11_15_23/0.16)] pt-10 ${results.length === 0 ? "mt-12" : "mt-16"}`}
              >
                <FeTag code="CAT-04" title="Talvez você se interesse" className="-top-4 left-0" />
                <h2 id="sugestoes-titulo" className="t-title text-[clamp(1.6rem,2.6vw,2.4rem)]">
                  Talvez você se interesse
                </h2>
                <p className="mt-2 text-[16px] text-[var(--ink-mute)]">Não é exatamente o que você buscou, mas chega perto.</p>
                <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 min-[87.5rem]:grid-cols-4">
                  {suggestions.map(({ car, reasons }, i) => (
                    <motion.li
                      key={car.slug}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: i * 0.06, ease }}
                    >
                      <VehicleCard car={car} reason={reasons.join(" · ")} />
                    </motion.li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </section>

      <FilterDrawer open={drawer} onClose={closeDrawer} onClear={clearAll} results={results.length} active={activeCount}>
        <FilterPanel cars={cars} filters={filters} onPatch={patch} />
      </FilterDrawer>
    </>
  );
}

/* -------------------------------------------------------------------------
   Chips removíveis
   ---------------------------------------------------------------------- */

function ChipList({
  chips,
  onRemove,
  tone,
}: {
  chips: ActiveChip[];
  onRemove: (chip: ActiveChip) => void;
  tone: "night" | "paper";
}) {
  return (
    <LayoutGroup>
      <ul className="contents">
        <AnimatePresence mode="popLayout" initial={false}>
          {chips.map((chip) => (
            <motion.li
              layout
              key={chip.id}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={`inline-flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-3.5 text-[14px] font-medium ${
                tone === "night" ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white"
              }`}
            >
              {chip.label}
              <button
                type="button"
                aria-label={`Remover filtro: ${chip.label}`}
                onClick={() => onRemove(chip)}
                className={`grid h-6 w-6 place-items-center rounded-full transition-colors ${tone === "night" ? "hover:bg-[var(--paper-3)]" : "hover:bg-white/20"}`}
              >
                <Close className="h-3.5 w-3.5" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </LayoutGroup>
  );
}

/* -------------------------------------------------------------------------
   CAT-06 · vazio (com saída) e erro (com "Tentar de novo")
   ---------------------------------------------------------------------- */

function EmptyState({
  chips,
  onRemove,
  onClear,
  onAlert,
}: {
  chips: ActiveChip[];
  onRemove: (chip: ActiveChip) => void;
  onClear: () => void;
  onAlert: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="rounded-[20px] bg-[var(--paper-2)] p-6 sm:p-10"
    >
      <p className="t-spec text-[var(--blue)]">Nenhum resultado</p>
      <h3 className="t-title mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)]">Não encontramos veículos com esses filtros</h3>
      <p className="mt-3 max-w-xl text-[16px] text-[var(--ink-mute)]">
        Tire um dos filtros abaixo ou veja os carros parecidos logo em seguida. Se preferir, a gente avisa quando entrar um carro
        assim.
      </p>
      {chips.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <ChipList chips={chips} onRemove={onRemove} tone="paper" />
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <PillButton tone="blue" size="md" magnetic={false} onClick={onClear}>
          Limpar todos os filtros
        </PillButton>
        <button
          type="button"
          onClick={onAlert}
          className="inline-flex items-center gap-1.5 px-2 py-2 text-[15px] font-semibold text-[var(--blue)]"
        >
          Avise-me quando chegar <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="rounded-[20px] bg-[var(--paper-2)] p-6 sm:p-10"
    >
      <p className="t-spec text-[#c2410c]">Algo deu errado</p>
      <h3 className="t-title mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)]">Não conseguimos carregar os carros agora</h3>
      <p className="mt-3 max-w-xl text-[16px] text-[var(--ink-mute)]">
        Pode ser a conexão ou uma instabilidade do nosso lado. Seus filtros continuam salvos: é só tentar de novo.
      </p>
      <div className="mt-8">
        <PillButton tone="ink" size="md" magnetic={false} onClick={onRetry}>
          Tentar de novo
        </PillButton>
      </div>
    </motion.div>
  );
}
