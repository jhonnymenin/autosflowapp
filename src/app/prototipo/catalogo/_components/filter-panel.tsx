"use client";

/**
 * Coluna de filtros do catálogo (no celular, a mesma coluna dentro da gaveta).
 *
 * - CAT-01: marca, modelo e versão em cascata, só com o que há no estoque.
 * - CAT-02: ano em dois seletores (ano-modelo, sem contagem); preço e km em
 *   campos com máscara de milhar e exemplo; valor invertido só avisa.
 * - CAT-03: caixas de marcar com "ou" dentro do grupo e "e" entre grupos,
 *   contagem que respeita os outros filtros, grade de dígitos para o final da
 *   placa. Grupos com 0 ou 1 opção somem (Localização: todo o estoque está em
 *   São Paulo) — melhoria nossa, para não mostrar filtro que não filtra.
 */
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import type { ProtoCar } from "../../_lib/types";
import { Check, ChevronDown, Close } from "../../_components/icons";
import { ease } from "../../_components/motion";
import { FeTag, useProto } from "../../_components/shell";
import {
  countsOf,
  formatThousands,
  GROUP_LABELS,
  matches,
  MULTI_KEYS,
  optionsOf,
  type Filters,
  type MultiKey,
} from "../_lib/filters";

type Patch = (patch: Partial<Filters>) => void;

const fieldBase =
  "w-full rounded-[10px] bg-white text-[15px] text-[var(--ink)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-[var(--blue)] disabled:cursor-not-allowed disabled:bg-[var(--paper-3)] disabled:text-[var(--ink-mute)]";
const selectClass = `${fieldBase} appearance-none py-3 pr-10 pl-3.5`;

/** Grupos que já começam abertos (CAT-03). */
const OPEN_BY_DEFAULT = new Set(["cascata", "ano", "preco", "cambio"]);

export function FilterPanel({ cars, filters, onPatch }: { cars: ProtoCar[]; filters: Filters; onPatch: Patch }) {
  // Com os códigos FE ligados, abre espaço para as etiquetas não cobrirem os grupos.
  const { feOn } = useProto();
  const options = useMemo(
    () =>
      Object.fromEntries(MULTI_KEYS.map((key) => [key, optionsOf(cars, key)])) as Record<MultiKey, ReturnType<typeof optionsOf>>,
    [cars],
  );
  const hiddenLocation = new Set(cars.map((car) => car.city)).size <= 1;

  return (
    <div className={`relative flex flex-col gap-2 transition-[padding] duration-300 ${feOn ? "pt-[3.75rem]" : ""}`}>
      <FeTag code="CAT-03" title="Filtros com múltipla escolha, chips e URL" className="top-0 left-0" />

      <Group
        id="cascata"
        title="Marca, modelo e versão"
        active={[filters.marca, filters.modelo, filters.versao].filter(Boolean).length}
      >
        <Cascade cars={cars} filters={filters} onPatch={onPatch} />
      </Group>

      <div className={`relative flex flex-col gap-2 transition-[padding] duration-300 ${feOn ? "pt-[3.75rem]" : ""}`}>
        <FeTag code="CAT-02" title="Ano, preço e quilometragem lado a lado" className="top-1 left-0" />
        <Group id="ano" title="Ano" active={filters.anoDe || filters.anoAte ? 1 : 0}>
          <YearRange cars={cars} from={filters.anoDe} to={filters.anoAte} onPatch={onPatch} />
        </Group>
        <Group id="preco" title="Preço" active={filters.precoMin || filters.precoMax ? 1 : 0}>
          <NumberRange
            legend="Preço"
            prefix="R$"
            example="Ex.: 50.000"
            min={filters.precoMin}
            max={filters.precoMax}
            onCommit={(min, max) => onPatch({ precoMin: min, precoMax: max })}
          />
        </Group>
        <Group id="km" title="Quilometragem" active={filters.kmMin || filters.kmMax ? 1 : 0}>
          <NumberRange
            legend="Quilometragem"
            suffix="km"
            example="Ex.: 20.000"
            min={filters.kmMin}
            max={filters.kmMax}
            onCommit={(min, max) => onPatch({ kmMin: min, kmMax: max })}
          />
        </Group>
      </div>

      {MULTI_KEYS.filter((key) => options[key].length > 1).map((key) => (
        <Group key={key} id={key} title={GROUP_LABELS[key]} active={filters[key].length}>
          {key === "finalPlaca" ? (
            <PlateGrid cars={cars} filters={filters} options={options[key]} onPatch={onPatch} />
          ) : (
            <Checkboxes cars={cars} filters={filters} group={key} options={options[key]} onPatch={onPatch} />
          )}
        </Group>
      ))}

      {hiddenLocation && (
        <p className="px-1 pt-3 text-[14px] leading-snug text-[var(--ink-mute)]">
          Todos os carros estão em {cars[0]?.city ?? "São Paulo"}, então o filtro de localização fica escondido até termos outra
          cidade.
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Grupo recolhível: anuncia aberto/fechado e sai da ordem do Tab fechado
   ---------------------------------------------------------------------- */

function Group({ id, title, active, children }: { id: string; title: string; active: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(OPEN_BY_DEFAULT.has(id) || active > 0);
  const regionId = useId();
  return (
    <section className="rounded-[14px] bg-[var(--paper-2)]">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={regionId}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between gap-3 rounded-[14px] px-4 py-3.5 text-left text-[15px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue)]"
        >
          <span className="flex items-center gap-2">
            {title}
            {active > 0 && (
              <span className="t-num grid h-5 min-w-5 place-items-center rounded-full bg-[var(--blue)] px-1.5 text-[11.5px] text-white">
                {active}
                <span className="sr-only"> {active === 1 ? "filtro ativo" : "filtros ativos"}</span>
              </span>
            )}
          </span>
          <ChevronDown className={`h-4.5 w-4.5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <motion.div
        id={regionId}
        role="region"
        aria-label={title}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease }}
        inert={!open}
        className="overflow-hidden"
      >
        <div className="px-4 pt-0.5 pb-4">{children}</div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   CAT-01 · Cascata
   ---------------------------------------------------------------------- */

function Cascade({ cars, filters, onPatch }: { cars: ProtoCar[]; filters: Filters; onPatch: Patch }) {
  const ids = { make: useId(), model: useId(), version: useId(), modelHint: useId(), versionHint: useId() };
  const pool = useMemo(() => cars.filter((car) => matches(car, filters, "cascata")), [cars, filters]);
  const count = (test: (car: ProtoCar) => boolean) => pool.filter(test).length;

  const makes = [...new Set(cars.map((car) => car.make))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const models = filters.marca
    ? [...new Set(cars.filter((car) => car.make === filters.marca).map((car) => car.model))].sort((a, b) =>
        a.localeCompare(b, "pt-BR"),
      )
    : [];
  const versions = filters.modelo
    ? [...new Set(cars.filter((car) => car.model === filters.modelo).map((car) => car.version))].sort((a, b) =>
        a.localeCompare(b, "pt-BR"),
      )
    : [];

  return (
    <div className="flex flex-col gap-3">
      <div>
        <label htmlFor={ids.make} className="mb-1.5 block text-[14px] font-medium text-[var(--ink-mute)]">
          Marca
        </label>
        <SelectShell>
          <select
            id={ids.make}
            value={filters.marca}
            onChange={(event) => onPatch({ marca: event.target.value, modelo: "", versao: "" })}
            className={selectClass}
          >
            <option value="">Todas as marcas</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make} ({count((car) => car.make === make)})
              </option>
            ))}
          </select>
        </SelectShell>
      </div>

      <div>
        <label htmlFor={ids.model} className="mb-1.5 block text-[14px] font-medium text-[var(--ink-mute)]">
          Modelo
        </label>
        <SelectShell>
          <select
            id={ids.model}
            value={filters.modelo}
            disabled={!filters.marca}
            aria-describedby={!filters.marca ? ids.modelHint : undefined}
            onChange={(event) => onPatch({ modelo: event.target.value, versao: "" })}
            className={selectClass}
          >
            <option value="">{filters.marca ? "Todos os modelos" : "Modelo"}</option>
            {models.map((model) => (
              <option key={model} value={model}>
                {model} ({count((car) => car.make === filters.marca && car.model === model)})
              </option>
            ))}
          </select>
        </SelectShell>
        {!filters.marca && (
          <p id={ids.modelHint} className="mt-1.5 text-[14px] text-[var(--ink-mute)]">
            Escolha a marca primeiro
          </p>
        )}
      </div>

      <div>
        <label htmlFor={ids.version} className="mb-1.5 block text-[14px] font-medium text-[var(--ink-mute)]">
          Versão
        </label>
        <SelectShell>
          <select
            id={ids.version}
            value={filters.versao}
            disabled={!filters.modelo}
            aria-describedby={!filters.modelo ? ids.versionHint : undefined}
            onChange={(event) => onPatch({ versao: event.target.value })}
            className={selectClass}
          >
            <option value="">{filters.modelo ? "Todas as versões" : "Versão"}</option>
            {versions.map((version) => (
              <option key={version} value={version}>
                {version} ({count((car) => car.model === filters.modelo && car.version === version)})
              </option>
            ))}
          </select>
        </SelectShell>
        {!filters.modelo && (
          <p id={ids.versionHint} className="mt-1.5 text-[14px] text-[var(--ink-mute)]">
            Escolha o modelo primeiro
          </p>
        )}
      </div>
    </div>
  );
}

function SelectShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-mute)]" />
    </div>
  );
}

/* -------------------------------------------------------------------------
   CAT-02 · Ano, preço e quilometragem
   ---------------------------------------------------------------------- */

const INVERTED = "O valor inicial é maior que o final.";

/**
 * Rascunho local dos dois campos. Só vai para os filtros quando o intervalo é
 * válido; se os filtros mudarem por fora (chip removido, busca em texto), o
 * rascunho acompanha.
 */
type Draft = { min: number | undefined; max: number | undefined };

function useRangeDraft(min: number | undefined, max: number | undefined) {
  const [draft, setDraft] = useState<Draft>({ min, max });
  const [seen, setSeen] = useState({ min, max });
  if (seen.min !== min || seen.max !== max) {
    setSeen({ min, max });
    if (draft.min !== min || draft.max !== max) setDraft({ min, max });
  }
  const inverted = draft.min !== undefined && draft.max !== undefined && draft.min > draft.max;
  return { draft, setDraft, inverted };
}

function YearRange({ cars, from, to, onPatch }: { cars: ProtoCar[]; from?: number; to?: number; onPatch: Patch }) {
  const { draft, setDraft, inverted } = useRangeDraft(from, to);
  const ids = { from: useId(), to: useId(), warn: useId() };
  const years = useMemo(() => {
    const all = cars.map((car) => car.yearModel).filter((year) => year > 0);
    const list: number[] = [];
    for (let year = Math.min(...all); year <= Math.max(...all); year += 1) list.push(year);
    return list;
  }, [cars]);

  const change = (next: Draft) => {
    setDraft(next);
    if (next.min !== undefined && next.max !== undefined && next.min > next.max) return;
    onPatch({ anoDe: next.min, anoAte: next.max });
  };

  return (
    <fieldset>
      <legend className="sr-only">Ano-modelo</legend>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["min", "De", ids.from],
            ["max", "Até", ids.to],
          ] as const
        ).map(([side, label, id]) => (
          <div key={side}>
            <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-[var(--ink-mute)]">
              {label}
            </label>
            <SelectShell>
              <select
                id={id}
                value={draft[side] ?? ""}
                aria-invalid={inverted || undefined}
                aria-describedby={inverted ? ids.warn : undefined}
                onChange={(event) => change({ ...draft, [side]: event.target.value ? Number(event.target.value) : undefined })}
                className={selectClass}
              >
                <option value="">Qualquer</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </SelectShell>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[14px] text-[var(--ink-mute)]">Pelo ano-modelo: em “2020/2021”, vale 2021.</p>
      <Warning id={ids.warn} show={inverted} />
    </fieldset>
  );
}

function NumberRange({
  legend,
  prefix,
  suffix,
  example,
  min,
  max,
  onCommit,
}: {
  legend: string;
  prefix?: string;
  suffix?: string;
  example: string;
  min?: number;
  max?: number;
  onCommit: (min: number | undefined, max: number | undefined) => void;
}) {
  const { draft, setDraft, inverted } = useRangeDraft(min, max);
  const ids = { min: useId(), max: useId(), hint: useId(), warn: useId() };
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const commit = (next: Draft, wait: number) => {
    if (timer.current) window.clearTimeout(timer.current);
    if (next.min !== undefined && next.max !== undefined && next.min > next.max) return;
    if (next.min === min && next.max === max) return;
    timer.current = window.setTimeout(() => onCommit(next.min, next.max), wait);
  };

  const describedBy = [ids.hint, inverted ? ids.warn : ""].filter(Boolean).join(" ");

  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ["min", "De", ids.min],
            ["max", "Até", ids.max],
          ] as const
        ).map(([side, label, id]) => (
          <div key={side}>
            <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-[var(--ink-mute)]">
              {label}
              <span className="sr-only">{prefix ? ", em reais" : suffix ? ", em quilômetros" : ""}</span>
            </label>
            <div className="relative">
              {prefix && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[14px] text-[var(--ink-mute)]"
                >
                  {prefix}
                </span>
              )}
              <input
                id={id}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                enterKeyHint="search"
                value={draft[side] !== undefined ? formatThousands(draft[side]) : ""}
                aria-invalid={inverted || undefined}
                aria-describedby={describedBy}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, "").slice(0, 9);
                  const next = { ...draft, [side]: digits ? Number(digits) : undefined };
                  setDraft(next);
                  commit(next, 600);
                }}
                onBlur={() => commit(draft, 0)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    commit(draft, 0);
                  }
                }}
                className={`${fieldBase} py-3 font-medium tabular-nums ${prefix ? "pl-10" : "pl-3.5"} ${suffix ? "pr-10" : "pr-3"} ${inverted ? "ring-2 ring-[#c2410c]" : ""}`}
              />
              {suffix && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[14px] text-[var(--ink-mute)]"
                >
                  {suffix}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p id={ids.hint} className="mt-2 text-[14px] text-[var(--ink-mute)]">
        {example}
      </p>
      <Warning id={ids.warn} show={inverted} />
    </fieldset>
  );
}

function Warning({ id, show }: { id: string; show: boolean }) {
  return (
    <p id={id} aria-live="polite" className="text-[14px] font-semibold text-[#c2410c]">
      <AnimatePresence initial={false}>
        {show && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="mt-1.5 block"
          >
            {INVERTED}
          </motion.span>
        )}
      </AnimatePresence>
    </p>
  );
}

/* -------------------------------------------------------------------------
   CAT-03 · Caixas de marcar e grade de dígitos
   ---------------------------------------------------------------------- */

function toggle(list: string[], value: string, on: boolean): string[] {
  return on ? [...new Set([...list, value])] : list.filter((item) => item !== value);
}

function Checkboxes({
  cars,
  filters,
  group,
  options,
  onPatch,
}: {
  cars: ProtoCar[];
  filters: Filters;
  group: MultiKey;
  options: { value: string; label: string }[];
  onPatch: Patch;
}) {
  const counts = useMemo(() => countsOf(cars, filters, group), [cars, filters, group]);
  return (
    <ul className="flex flex-col gap-0.5">
      {options.map((option) => {
        const n = counts.get(option.value) ?? 0;
        const checked = filters[group].includes(option.value);
        const dim = n === 0 && !checked;
        return (
          <li key={option.value}>
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-[8px] px-1.5 py-2 transition-colors hover:bg-[var(--paper)] ${dim ? "opacity-50" : ""}`}
            >
              <span className="relative grid h-5 w-5 shrink-0 place-items-center">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => onPatch({ [group]: toggle(filters[group], option.value, event.target.checked) })}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-[6px] bg-[var(--paper-3)] transition-colors checked:bg-[var(--blue)] focus-visible:ring-2 focus-visible:ring-[var(--blue)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper-2)]"
                />
                <Check className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
              </span>
              <span className="flex-1 text-[15px]">{option.label}</span>
              <span aria-hidden="true" className="t-num text-[14px] text-[var(--ink-mute)]">
                {n}
              </span>
              <span className="sr-only">, {n === 1 ? "1 veículo" : `${n} veículos`}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

function PlateGrid({
  cars,
  filters,
  options,
  onPatch,
}: {
  cars: ProtoCar[];
  filters: Filters;
  options: { value: string; label: string }[];
  onPatch: Patch;
}) {
  const counts = useMemo(() => countsOf(cars, filters, "finalPlaca"), [cars, filters]);
  const hintId = useId();
  const plated = cars.filter((car) => car.plateEnd).length;
  return (
    <div role="group" aria-label="Final da placa" aria-describedby={hintId}>
      <ul className="grid grid-cols-5 gap-2">
        {options.map((option) => {
          const n = counts.get(option.value) ?? 0;
          const checked = filters.finalPlaca.includes(option.value);
          return (
            <li key={option.value}>
              <label
                className={`relative grid h-12 cursor-pointer place-items-center rounded-[10px] bg-white transition-colors has-[:checked]:bg-[var(--ink)] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--blue)] ${n === 0 && !checked ? "opacity-50" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => onPatch({ finalPlaca: toggle(filters.finalPlaca, option.value, event.target.checked) })}
                  className="sr-only"
                />
                <span aria-hidden="true" className="t-num text-[18px]">
                  {option.value}
                </span>
                <span aria-hidden="true" className="absolute top-1 right-1.5 text-[11.5px] font-semibold opacity-60">
                  {n}
                </span>
                <span className="sr-only">
                  Final {option.value}, {n === 1 ? "1 veículo" : `${n} veículos`}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p id={hintId} className="mt-3 text-[14px] leading-snug text-[var(--ink-mute)]">
        Rodízio em São Paulo: finais 1 e 2 na segunda, 3 e 4 na terça, 5 e 6 na quarta, 7 e 8 na quinta, 9 e 0 na sexta. Aparecem
        só os finais do estoque ({plated} de {cars.length} carros com placa cadastrada).
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Gaveta do celular (CAT-03): abre e fecha por teclado, "Ver N resultados"
   ---------------------------------------------------------------------- */

export function FilterDrawer({
  open,
  onClose,
  onClear,
  results,
  active,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onClear: () => void;
  results: number;
  active: number;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();

    const focusables = () =>
      [
        ...(panelRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]",
        ) ?? []),
      ].filter((element) => !element.closest("[inert]"));
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      lenis?.start();
      previous?.focus();
    };
  }, [open, onClose, lenis]);

  const cta = results === 0 ? "Ver sugestões" : results === 1 ? "Ver 1 resultado" : `Ver ${results} resultados`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Fechar filtros"
            onClick={onClose}
            className="absolute inset-0 bg-black/60"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease }}
            className="absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col rounded-t-[22px] bg-[var(--paper)] text-[var(--ink)]"
          >
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <h2 id={titleId} className="text-[22px] font-bold tracking-[-0.02em]">
                Filtros
              </h2>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                aria-label="Fechar filtros"
                className="grid h-11 w-11 place-items-center rounded-full bg-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue)]"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
              {children}
            </div>
            <div className="flex items-center gap-4 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {active > 0 && (
                <button
                  type="button"
                  onClick={onClear}
                  className="shrink-0 text-[15px] font-semibold underline underline-offset-4"
                >
                  Limpar tudo
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full bg-[var(--blue)] px-6 py-4 text-[16px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2"
              >
                {cta}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
