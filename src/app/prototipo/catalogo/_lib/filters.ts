/**
 * Catálogo (CAT-01 a CAT-04 e CAT-06) — estado dos filtros, leitura e escrita
 * da URL, contagens por opção e o bloco "Talvez você se interesse".
 *
 * Funções puras sobre `ProtoCar[]` (sem placa inteira): servem ao servidor e
 * ao cliente. O vocabulário da URL é o do DESIGN.md.
 */
import { colorLabel, colorSlug, norm, parseSentence, slugOf, type Parsed } from "../../_lib/search";
import type { ProtoCar } from "../../_lib/types";

export const ORDENS = [
  { value: "relevancia", label: "Relevância" },
  { value: "menor-preco", label: "Menor preço" },
  { value: "maior-preco", label: "Maior preço" },
  { value: "menor-km", label: "Menor km" },
  { value: "mais-novo", label: "Mais novo" },
] as const;

export type Ordem = (typeof ORDENS)[number]["value"];

export const MULTI_KEYS = ["cambio", "combustivel", "carroceria", "cor", "finalPlaca", "selos"] as const;
export type MultiKey = (typeof MULTI_KEYS)[number];

export interface Filters {
  /** Texto que a busca não entendeu: filtra por palavra (CAT-01, queda para texto). */
  q: string;
  marca: string;
  modelo: string;
  versao: string;
  anoDe?: number;
  anoAte?: number;
  precoMin?: number;
  precoMax?: number;
  kmMin?: number;
  kmMax?: number;
  cambio: string[];
  combustivel: string[];
  carroceria: string[];
  cor: string[];
  finalPlaca: string[];
  selos: string[];
  ordem: Ordem;
  pagina: number;
}

export const EMPTY: Filters = {
  q: "",
  marca: "",
  modelo: "",
  versao: "",
  cambio: [],
  combustivel: [],
  carroceria: [],
  cor: [],
  finalPlaca: [],
  selos: [],
  ordem: "relevancia",
  pagina: 1,
};

/** Cards por página: "Carregar mais" soma mais uma página (pagina= na URL). */
export const PAGE_SIZE = 6;

export type Group = "q" | "cascata" | "ano" | "preco" | "km" | MultiKey;

export const GROUP_LABELS: Record<MultiKey, string> = {
  cambio: "Câmbio",
  combustivel: "Combustível",
  carroceria: "Carroceria",
  cor: "Cor",
  finalPlaca: "Final da placa",
  selos: "Selos e ofertas",
};

const SEALS = ["verified", "baixa-km", "abaixo-fipe", "super-preco"] as const;
const SEAL_LABELS: Record<(typeof SEALS)[number], string> = {
  verified: "Com laudo Verified",
  "baixa-km": "Baixa km",
  "abaixo-fipe": "Abaixo da FIPE",
  "super-preco": "Super preço",
};
const BODY_ORDER = ["suv", "hatch", "sedan", "picape"];
const BODY_LABELS: Record<string, string> = { suv: "SUV", hatch: "Hatch", sedan: "Sedã", picape: "Picape" };

export function valuesOf(car: ProtoCar, key: MultiKey): string[] {
  switch (key) {
    case "cambio":
      return [slugOf(car.gearbox)];
    case "combustivel":
      return [slugOf(car.fuel)];
    case "carroceria":
      return car.body ? [car.body] : [];
    case "cor":
      return [colorSlug(car.color)];
    case "finalPlaca":
      return car.plateEnd ? [car.plateEnd] : [];
    case "selos":
      return car.badges.filter((badge) => (SEALS as readonly string[]).includes(badge));
  }
}

export interface Option {
  value: string;
  label: string;
}

/** As opções de cada grupo: só o que existe no estoque (CAT-03). */
export function optionsOf(cars: ProtoCar[], key: MultiKey): Option[] {
  const seen = new Map<string, { label: string; n: number }>();
  for (const car of cars) {
    for (const value of valuesOf(car, key)) {
      const label =
        key === "cambio"
          ? car.gearbox
          : key === "combustivel"
            ? car.fuel
            : key === "carroceria"
              ? (BODY_LABELS[value] ?? value)
              : key === "cor"
                ? colorLabel(value)
                : key === "selos"
                  ? SEAL_LABELS[value as (typeof SEALS)[number]]
                  : value;
      const entry = seen.get(value);
      seen.set(value, { label, n: (entry?.n ?? 0) + 1 });
    }
  }
  const list = [...seen.entries()].map(([value, { label, n }]) => ({ value, label, n }));
  if (key === "carroceria") list.sort((a, b) => BODY_ORDER.indexOf(a.value) - BODY_ORDER.indexOf(b.value));
  else if (key === "selos") list.sort((a, b) => SEALS.indexOf(a.value as never) - SEALS.indexOf(b.value as never));
  else if (key === "finalPlaca") list.sort((a, b) => Number(a.value) - Number(b.value));
  else if (key === "cambio") list.sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
  else list.sort((a, b) => b.n - a.n || a.label.localeCompare(b.label, "pt-BR"));
  return list.map(({ value, label }) => ({ value, label }));
}

/* -------------------------------------------------------------------------
   Combinação: "ou" dentro do grupo, "e" entre grupos (CAT-03)
   ---------------------------------------------------------------------- */

function haystack(car: ProtoCar): string {
  return norm(
    `${car.make} ${car.model} ${car.version} ${car.color} ${car.fuel} ${car.bodyLabel ?? ""} ${car.gearbox} ${car.year} ${car.ref}`,
  );
}

export function matches(car: ProtoCar, f: Filters, skip?: Group): boolean {
  if (skip !== "q" && f.q.trim()) {
    const text = haystack(car);
    if (
      !norm(f.q)
        .split(/\s+/)
        .every((word) => text.includes(word))
    )
      return false;
  }
  if (skip !== "cascata") {
    if (f.marca && car.make !== f.marca) return false;
    if (f.modelo && car.model !== f.modelo) return false;
    if (f.versao && car.version !== f.versao) return false;
  }
  if (skip !== "ano") {
    if (f.anoDe !== undefined && car.yearModel < f.anoDe) return false;
    if (f.anoAte !== undefined && car.yearModel > f.anoAte) return false;
  }
  if (skip !== "preco") {
    if (f.precoMin !== undefined && car.price < f.precoMin) return false;
    if (f.precoMax !== undefined && car.price > f.precoMax) return false;
  }
  if (skip !== "km") {
    if (f.kmMin !== undefined && car.km < f.kmMin) return false;
    if (f.kmMax !== undefined && car.km > f.kmMax) return false;
  }
  for (const key of MULTI_KEYS) {
    if (skip === key || f[key].length === 0) continue;
    if (!valuesOf(car, key).some((value) => f[key].includes(value))) return false;
  }
  return true;
}

/** Contagem de cada opção considerando os outros filtros (sem contar o próprio grupo). */
export function countsOf(cars: ProtoCar[], f: Filters, key: MultiKey): Map<string, number> {
  const counts = new Map<string, number>();
  for (const car of cars) {
    if (!matches(car, f, key)) continue;
    for (const value of valuesOf(car, key)) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

export function sortCars(list: ProtoCar[], ordem: Ordem): ProtoCar[] {
  const sorted = [...list];
  switch (ordem) {
    case "menor-preco":
      return sorted.sort((a, b) => a.price - b.price);
    case "maior-preco":
      return sorted.sort((a, b) => b.price - a.price);
    case "menor-km":
      return sorted.sort((a, b) => a.km - b.km);
    case "mais-novo":
      return sorted.sort((a, b) => b.yearModel - a.yearModel || a.km - b.km);
    default:
      // Relevância: laudo primeiro (nota maior), depois mais selos, depois mais novo.
      return sorted.sort(
        (a, b) => (b.laudo ?? 0) - (a.laudo ?? 0) || b.badges.length - a.badges.length || b.yearModel - a.yearModel,
      );
  }
}

/* -------------------------------------------------------------------------
   URL (DESIGN.md) — leitura com descarte do que não existe no estoque
   ---------------------------------------------------------------------- */

const ORDER_OF_PARAMS = [
  "q",
  "marca",
  "modelo",
  "versao",
  "anoDe",
  "anoAte",
  "precoMin",
  "precoMax",
  "kmMin",
  "kmMax",
  "cambio",
  "combustivel",
  "carroceria",
  "cor",
  "finalPlaca",
  "selos",
  "ordem",
  "pagina",
] as const;

function int(value: string | null): number | undefined {
  if (!value) return undefined;
  const n = Number(value.replace(/\D/g, ""));
  return Number.isFinite(n) && value.replace(/\D/g, "") !== "" ? Math.max(0, Math.round(n)) : undefined;
}

/** Marca, modelo e versão só do estoque; trocar a marca invalida os seguintes. */
function cascade(cars: ProtoCar[], marca: string, modelo: string, versao: string) {
  const make = [...new Set(cars.map((c) => c.make))].find((m) => norm(m) === norm(marca)) ?? "";
  const modelCars = cars.filter((c) => (!make || c.make === make) && norm(c.model) === norm(modelo));
  const model = modelCars[0]?.model ?? "";
  const version = model
    ? ((
        modelCars.find((c) => norm(c.version) === norm(versao)) ??
        modelCars.find((c) => norm(versao) !== "" && norm(c.version).startsWith(`${norm(versao)} `))
      )?.version ?? "")
    : "";
  return { marca: make || (model ? modelCars[0].make : ""), modelo: model, versao: version };
}

function range(min: number | undefined, max: number | undefined): [number | undefined, number | undefined] {
  if (min !== undefined && max !== undefined && min > max) return [undefined, undefined];
  return [min || undefined, max || undefined];
}

export interface FromText {
  /** A frase como a pessoa digitou. */
  text: string;
  /** Chips (ids) que vieram da frase, para o aviso "Entendemos:". */
  ids: string[];
  discarded: string[];
}

/** Aplica o resultado do interpretador nos filtros (CAT-01). */
export function fromParsed(base: Filters, parsed: Parsed, rest: string, cars: ProtoCar[]): Filters {
  const c = cascade(cars, parsed.make ?? "", parsed.model ?? "", parsed.version ?? "");
  const [anoDe, anoAte] = range(parsed.minYear, parsed.maxYear);
  const [precoMin, precoMax] = range(parsed.minPrice, parsed.maxPrice);
  return {
    ...base,
    q: rest,
    ...c,
    anoDe,
    anoAte,
    precoMin,
    precoMax,
    kmMax: parsed.maxKm,
    cambio: parsed.gearbox ? [slugOf(parsed.gearbox)] : [],
    combustivel: parsed.fuel ? [slugOf(parsed.fuel)] : [],
    carroceria: parsed.body ? [parsed.body] : [],
    cor: parsed.color ? [colorSlug(parsed.color)] : [],
    selos: parsed.seal ? [parsed.seal] : [],
    finalPlaca: [],
    pagina: 1,
  };
}

/** Uma frase vira filtros + o aviso "Entendemos:". */
export function understand(text: string, base: Filters, cars: ProtoCar[]): { filters: Filters; fromText: FromText } {
  const { parsed, rest, discarded } = parseSentence(text, cars);
  const filters = fromParsed({ ...EMPTY, ordem: base.ordem }, parsed, rest, cars);
  return {
    filters,
    fromText: { text, ids: activeChips(filters, cars).map((chip) => chip.id), discarded },
  };
}

export function fromParams(params: URLSearchParams, cars: ProtoCar[]): { filters: Filters; fromText?: FromText } {
  const get = (key: string) => params.get(key)?.trim() ?? "";
  const list = (key: MultiKey) => {
    const allowed = new Set(optionsOf(cars, key).map((o) => o.value));
    const raw = get(key)
      .split(",")
      .map((value) => (key === "cor" ? colorSlug(value) : slugOf(value)))
      .filter((value) => allowed.has(value));
    return [...new Set(raw)];
  };
  const [anoDe, anoAte] = range(int(params.get("anoDe")), int(params.get("anoAte")));
  const [precoMin, precoMax] = range(int(params.get("precoMin")), int(params.get("precoMax")));
  const [kmMin, kmMax] = range(int(params.get("kmMin")), int(params.get("kmMax")));
  const ordem = ORDENS.some((o) => o.value === get("ordem")) ? (get("ordem") as Ordem) : "relevancia";

  let filters: Filters = {
    q: get("q").slice(0, 120),
    ...cascade(cars, get("marca"), get("modelo"), get("versao")),
    anoDe,
    anoAte,
    precoMin,
    precoMax,
    kmMin,
    kmMax,
    cambio: list("cambio"),
    combustivel: list("combustivel"),
    carroceria: list("carroceria"),
    cor: list("cor"),
    finalPlaca: list("finalPlaca"),
    selos: list("selos"),
    ordem,
    pagina: Math.max(1, Math.min(50, int(params.get("pagina")) ?? 1)),
  };

  // Uma frase inteira no q (link compartilhado, busca da home): interpreta e
  // completa o que a URL ainda não diz. O texto que sobrar continua como q.
  if (!filters.q) return { filters };
  const { parsed, rest, discarded } = parseSentence(filters.q, cars);
  const understood = Object.keys(parsed).some((key) => key !== "city");
  if (!understood && discarded.length === 0) return { filters };
  const fromSentence = fromParsed(EMPTY, parsed, rest, cars);
  const before = new Set(activeChips({ ...filters, q: "" }, cars).map((chip) => chip.id));
  const merged: Filters = {
    ...filters,
    q: rest,
    ...(filters.marca ? {} : { marca: fromSentence.marca, modelo: fromSentence.modelo, versao: fromSentence.versao }),
    anoDe: filters.anoDe ?? fromSentence.anoDe,
    anoAte: filters.anoAte ?? fromSentence.anoAte,
    precoMin: filters.precoMin ?? fromSentence.precoMin,
    precoMax: filters.precoMax ?? fromSentence.precoMax,
    kmMax: filters.kmMax ?? fromSentence.kmMax,
  };
  for (const key of MULTI_KEYS) merged[key] = [...new Set([...filters[key], ...fromSentence[key]])];
  filters = merged;
  const ids = activeChips(filters, cars)
    .map((chip) => chip.id)
    .filter((id) => !before.has(id));
  return { filters, fromText: { text: params.get("q") ?? "", ids, discarded } };
}

/** Escreve a URL sem máscara, com vírgulas legíveis nos de múltipla escolha. */
export function toQuery(f: Filters): string {
  const values: Record<(typeof ORDER_OF_PARAMS)[number], string | undefined> = {
    q: f.q.trim() || undefined,
    marca: f.marca || undefined,
    modelo: f.modelo || undefined,
    versao: f.versao || undefined,
    anoDe: f.anoDe?.toString(),
    anoAte: f.anoAte?.toString(),
    precoMin: f.precoMin?.toString(),
    precoMax: f.precoMax?.toString(),
    kmMin: f.kmMin?.toString(),
    kmMax: f.kmMax?.toString(),
    cambio: f.cambio.join(",") || undefined,
    combustivel: f.combustivel.join(",") || undefined,
    carroceria: f.carroceria.join(",") || undefined,
    cor: f.cor.join(",") || undefined,
    finalPlaca: f.finalPlaca.join(",") || undefined,
    selos: f.selos.join(",") || undefined,
    ordem: f.ordem !== "relevancia" ? f.ordem : undefined,
    pagina: f.pagina > 1 ? String(f.pagina) : undefined,
  };
  return ORDER_OF_PARAMS.filter((key) => values[key] !== undefined)
    .map((key) => `${key}=${encodeURIComponent(values[key] as string).replace(/%2C/g, ",")}`)
    .join("&");
}

/* -------------------------------------------------------------------------
   Chips dos filtros ativos (CAT-03) e rótulos legíveis (CAT-06)
   ---------------------------------------------------------------------- */

const BRL = new Intl.NumberFormat("pt-BR");
export const formatThousands = (value: number) => BRL.format(value);
export const money = (value: number) => (value % 1000 === 0 ? `R$ ${BRL.format(value / 1000)} mil` : `R$ ${BRL.format(value)}`);

export interface ActiveChip {
  id: string;
  label: string;
}

export function activeChips(f: Filters, cars: ProtoCar[]): ActiveChip[] {
  const chips: ActiveChip[] = [];
  if (f.q.trim()) chips.push({ id: "q", label: `Texto: “${f.q.trim()}”` });
  if (f.marca) chips.push({ id: "marca", label: f.marca });
  if (f.modelo) chips.push({ id: "modelo", label: f.modelo });
  if (f.versao) chips.push({ id: "versao", label: f.versao });
  if (f.anoDe && f.anoAte) chips.push({ id: "ano", label: f.anoDe === f.anoAte ? `Ano ${f.anoDe}` : `${f.anoDe} a ${f.anoAte}` });
  else if (f.anoDe) chips.push({ id: "ano", label: `${f.anoDe} ou mais novo` });
  else if (f.anoAte) chips.push({ id: "ano", label: `Até ${f.anoAte}` });
  if (f.precoMin && f.precoMax) chips.push({ id: "preco", label: `${money(f.precoMin)} a ${money(f.precoMax)}` });
  else if (f.precoMin) chips.push({ id: "preco", label: `A partir de ${money(f.precoMin)}` });
  else if (f.precoMax) chips.push({ id: "preco", label: `Até ${money(f.precoMax)}` });
  if (f.kmMin && f.kmMax) chips.push({ id: "km", label: `${formatThousands(f.kmMin)} a ${formatThousands(f.kmMax)} km` });
  else if (f.kmMin) chips.push({ id: "km", label: `A partir de ${formatThousands(f.kmMin)} km` });
  else if (f.kmMax) chips.push({ id: "km", label: `Até ${formatThousands(f.kmMax)} km` });
  for (const key of MULTI_KEYS) {
    if (f[key].length === 0) continue;
    const labels = new Map(optionsOf(cars, key).map((o) => [o.value, o.label]));
    for (const value of f[key]) {
      const label = labels.get(value) ?? value;
      chips.push({ id: `${key}:${value}`, label: key === "finalPlaca" ? `Placa final ${label}` : label });
    }
  }
  return chips;
}

export function removeChip(f: Filters, id: string): Filters {
  const next: Filters = { ...f, pagina: 1 };
  switch (id) {
    case "q":
      return { ...next, q: "" };
    case "marca":
      return { ...next, marca: "", modelo: "", versao: "" };
    case "modelo":
      return { ...next, modelo: "", versao: "" };
    case "versao":
      return { ...next, versao: "" };
    case "ano":
      return { ...next, anoDe: undefined, anoAte: undefined };
    case "preco":
      return { ...next, precoMin: undefined, precoMax: undefined };
    case "km":
      return { ...next, kmMin: undefined, kmMax: undefined };
  }
  const [key, value] = id.split(":") as [MultiKey, string];
  if ((MULTI_KEYS as readonly string[]).includes(key)) return { ...next, [key]: f[key].filter((v) => v !== value) };
  return next;
}

/** Quantos filtros da coluna estão ativos (o texto da busca não conta). */
export function sidebarCount(f: Filters, cars: ProtoCar[]): number {
  return activeChips(f, cars).filter((chip) => chip.id !== "q").length;
}

/** Busca recente legível (CAT-06): "Honda Civic, até R$ 30 mil". */
export function readableSearch(f: Filters, cars: ProtoCar[]): string {
  const parts: string[] = [];
  const name = [f.marca, f.modelo, f.versao].filter(Boolean).join(" ");
  if (name) parts.push(name);
  const lower = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);
  for (const chip of activeChips(f, cars)) {
    if (["marca", "modelo", "versao"].includes(chip.id)) continue;
    if (chip.id === "q") parts.push(`“${f.q.trim()}”`);
    else if (chip.id.startsWith("carroceria:") || chip.id.startsWith("selos:")) parts.push(chip.label);
    else parts.push(lower(chip.label));
  }
  return parts.join(", ");
}

/* -------------------------------------------------------------------------
   CAT-04 — Talvez você se interesse
   ---------------------------------------------------------------------- */

/** Regras de proximidade num lugar só (peso e limite de preço). */
export const RELATED_CONFIG = {
  /** Quantos carros sugerir. */
  max: 4,
  /** O bloco só aparece com até este número de resultados (ou nenhum). */
  showWhenAtMost: 8,
  /** Preço parecido: até 25% acima ou abaixo da referência. */
  priceTolerance: 0.25,
  weights: { body: 2, make: 2, price: 1, option: 1 },
} as const;

export interface Suggestion {
  car: ProtoCar;
  reasons: string[];
}

export function related(cars: ProtoCar[], results: ProtoCar[], f: Filters): Suggestion[] {
  const inResults = new Set(results.map((car) => car.slug));
  const first = results[0];
  const bodies = f.carroceria.length > 0 ? f.carroceria : first?.body ? [first.body] : [];
  const make = f.marca || first?.make;
  const priceRef = f.precoMax ?? first?.price;
  const { weights, priceTolerance } = RELATED_CONFIG;

  // Reservados e vendidos nunca entram; o estoque do protótipo só tem carros disponíveis.
  const scored = cars
    .filter((car) => !inResults.has(car.slug))
    .map((car) => {
      let score = 0;
      const reasons: string[] = [];
      if (car.body && bodies.includes(car.body)) {
        score += weights.body;
        reasons.push("Mesma carroceria");
      }
      if (make && car.make === make) {
        score += weights.make;
        reasons.push("Mesma marca");
      }
      if (priceRef && Math.abs(car.price - priceRef) <= priceRef * priceTolerance) {
        score += weights.price;
        reasons.push("Preço parecido");
      }
      if (f.cambio.includes(slugOf(car.gearbox))) {
        score += weights.option;
        reasons.push(`Também ${car.gearbox.toLowerCase()}`);
      }
      if (f.combustivel.includes(slugOf(car.fuel))) {
        score += weights.option;
        reasons.push(`Também ${car.fuel.toLowerCase()}`);
      }
      if (f.cor.includes(colorSlug(car.color))) {
        score += weights.option;
        reasons.push("Mesma cor");
      }
      return { car, score, reasons };
    })
    .sort((a, b) => b.score - a.score || (b.car.laudo ?? 0) - (a.car.laudo ?? 0));

  return scored.slice(0, RELATED_CONFIG.max).map(({ car, reasons }) => ({
    car,
    reasons: reasons.length > 0 ? reasons.slice(0, 2) : [car.laudo ? `Laudo ${car.laudo}/100` : "Destaque do estoque"],
  }));
}
