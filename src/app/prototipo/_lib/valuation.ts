/**
 * Protótipo — UM motor de avaliação para o site inteiro.
 *
 * A pré-avaliação da home (FE-07) e o cadastro do carro (VEI-03/VEI-04) usam
 * esta mesma conta, e as telas depois do envio (VEI-07) mostram o valor que
 * ela devolveu. Assim o mesmo carro nunca aparece com três valores.
 *
 * VALORES DE EXEMPLO. Não é a tabela FIPE: a referência real vem do serviço
 * de dados escolhido pela equipe. Os percentuais são as sugestões do pacote
 * 03 e ficam numa tabela configurável (decisão em aberto no VEI-03/VEI-04).
 */

export const CURRENT_YEAR = 2026;

/** Percentuais de exemplo (VEI-03 e VEI-04). */
export const RULES = {
  kmPerYear: { low: 10000, high: 15000, lowBonus: 0.025, highPenalty: -0.03 },
  singleOwner: 0.02,
  collision: { nenhuma: 0, leve: -0.03, media: -0.08, grande: -0.15 },
  auction: -0.1,
  owners: { "1": 0, "2": -0.01, "3": -0.03 },
  repaint: -0.02,
  rangeSpread: 0.02,
  /** Exemplo da margem da AutosFlow: 5% com mínimo de R$ 5.000 (decisão em aberto). */
  margin: { pct: 0.05, min: 5000 },
} as const;

export type Collision = keyof typeof RULES.collision;
export type Owners = keyof typeof RULES.owners;

export interface CarAnswers {
  make: string;
  model: string;
  version: string;
  year: string;
  km: number;
  singleOwner?: boolean;
  collision?: Collision;
  auction?: boolean;
  owners?: Owners;
  repaint?: boolean;
}

export interface Valuation {
  fipe: number;
  adjustments: { label: string; pct: number }[];
  estimate: number;
  min: number;
  max: number;
  /** Quanto fica para quem vende depois da margem (a AutosFlow não compra o carro). */
  net: number;
  kmPerYear: number;
}

/* -------------------------------------------------------------------------
   Catálogo FIPE de exemplo (VEI-02)

   Formato parecido com o da FIPE: a "frase" mistura modelo e versão, e a
   lista traz "32000" (código de zero km) e anos futuros. A interface separa
   modelo e versão e esconde o que não vale, como pede o VEI-02.
   ---------------------------------------------------------------------- */

interface FipeRow {
  make: string;
  model: string;
  version: string;
  years: (number | 32000)[];
  /** Valor de exemplo para o ano mais novo; os outros anos descontam ~6% ao ano. */
  base: number;
}

const FIPE_SAMPLE: FipeRow[] = [
  { make: "Chevrolet", model: "Onix", version: "LT 1.0 Turbo Flex Aut.", years: [2020, 2021, 2022, 2023, 2024, 32000], base: 86900 },
  { make: "Chevrolet", model: "Onix", version: "LS 1.0 Flex Mec.", years: [2019, 2020, 2021], base: 61500 },
  { make: "Chevrolet", model: "Tracker", version: "LT 1.0 Turbo Flex Aut.", years: [2021, 2022, 2023, 2024, 2027], base: 112400 },
  { make: "Chevrolet", model: "Trailblazer", version: "LTZ 2.8 Diesel 4x4 Aut.", years: [2017, 2018, 2019], base: 168000 },
  { make: "Volkswagen", model: "Polo", version: "TSI 1.0 Flex Aut.", years: [2020, 2021, 2022, 2023], base: 89900 },
  { make: "Volkswagen", model: "Nivus", version: "Highline 1.0 TSI Flex Aut.", years: [2021, 2022, 2023, 2024, 32000], base: 128900 },
  { make: "Volkswagen", model: "T-Cross", version: "200 TSI 1.0 Flex Aut.", years: [2020, 2021, 2022], base: 109800 },
  { make: "Volkswagen", model: "Gol", version: "1.0 MPI Flex Mec.", years: [2016, 2017, 2018], base: 44900 },
  { make: "Fiat", model: "Argo", version: "Drive 1.0 Flex Mec.", years: [2020, 2021, 2022], base: 63800 },
  { make: "Fiat", model: "Toro", version: "Freedom 1.8 Flex Aut.", years: [2019, 2020, 2021], base: 112000 },
  { make: "Fiat", model: "Strada", version: "Volcano 1.3 Flex CD", years: [2021, 2022, 2023], base: 108500 },
  { make: "Hyundai", model: "HB20", version: "Comfort 1.0 Flex Mec.", years: [2019, 2020, 2021], base: 59900 },
  { make: "Hyundai", model: "Creta", version: "Action 1.6 Flex Aut.", years: [2021, 2022, 2023], base: 99800 },
  { make: "Toyota", model: "Corolla", version: "XEi 2.0 Flex Aut.", years: [2018, 2019, 2020], base: 121900 },
  { make: "Toyota", model: "Corolla Cross", version: "XRE 2.0 Flex Aut.", years: [2022, 2023, 2024], base: 158000 },
  { make: "Honda", model: "City", version: "Sedan EX 1.5 Flex Aut.", years: [2018, 2019, 2020], base: 86900 },
  { make: "Honda", model: "Civic", version: "Touring 1.5 Turbo CVT", years: [2018, 2019, 2020], base: 139000 },
  { make: "Honda", model: "HR-V", version: "EXL 1.8 Flex CVT", years: [2018, 2019], base: 108000 },
  { make: "Jeep", model: "Compass", version: "Longitude 2.0 Flex Aut.", years: [2019, 2020, 2021], base: 136500 },
  { make: "Jeep", model: "Renegade", version: "Sport 1.8 Flex Aut.", years: [2018, 2019, 2020], base: 84900 },
  { make: "Renault", model: "Kwid", version: "Zen 1.0 Flex Mec.", years: [2021, 2022, 2023], base: 52900 },
  { make: "Ford", model: "Ranger", version: "XLS 3.2 Diesel 4x4 Aut.", years: [2019, 2020, 2021, 2022], base: 162000 },
  { make: "Citroën", model: "C3", version: "GLX 1.4 Flex Mec.", years: [2011, 2012, 2013], base: 31900 },
  { make: "Nissan", model: "Kicks", version: "SV 1.6 Flex CVT", years: [2019, 2020, 2021], base: 94500 },
];

/** Marcas mais comuns primeiro (VEI-02), depois em ordem alfabética. */
const POPULAR = ["Chevrolet", "Volkswagen", "Fiat", "Hyundai", "Toyota", "Honda", "Jeep"];

const norm = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function fipeMakes(): string[] {
  const makes = [...new Set(FIPE_SAMPLE.map((row) => row.make))];
  return makes.sort((a, b) => {
    const pa = POPULAR.indexOf(a);
    const pb = POPULAR.indexOf(b);
    if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
    return a.localeCompare(b, "pt-BR");
  });
}

export function fipeModels(make: string): string[] {
  return [...new Set(FIPE_SAMPLE.filter((row) => row.make === make).map((row) => row.model))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  );
}

export function fipeVersions(make: string, model: string): string[] {
  return FIPE_SAMPLE.filter((row) => row.make === make && row.model === model).map((row) => row.version);
}

/** VEI-02: sem "32000" (zero km) e sem anos acima do ano atual. */
export function fipeYears(make: string, model: string, version: string): string[] {
  const row = FIPE_SAMPLE.find((r) => r.make === make && r.model === model && r.version === version);
  if (!row) return [];
  return row.years
    .filter((year): year is number => year !== 32000 && year <= CURRENT_YEAR)
    .sort((a, b) => b - a)
    .map(String);
}

/** Filtro das listas: ignora acentos e maiúsculas (VEI-02). */
export function filterOptions(options: string[], query: string): string[] {
  const q = norm(query);
  return q ? options.filter((option) => norm(option).includes(q)) : options;
}

/** Referência de exemplo (Honda City EX 2018 = R$ 77.207, como no material do pacote 03). */
export function referenceValue(make: string, model: string, version: string, year: string): number {
  const row = FIPE_SAMPLE.find((r) => r.make === make && r.model === model && r.version === version);
  if (!row || !year) return 0;
  if (make === "Honda" && model === "City" && year === "2018") return 77207;
  const newest = Math.max(...row.years.filter((y): y is number => y !== 32000 && y <= CURRENT_YEAR));
  return Math.round(row.base * Math.pow(0.94, newest - Number(year)));
}

/** VEI-01 (Fase 2): consulta pela placa. No protótipo, só a placa de teste responde. */
export const DEMO_PLATE = "ABC1D23";

export function lookupPlateDemo(plate: string): Pick<CarAnswers, "make" | "model" | "version" | "year"> | null {
  const clean = plate.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (clean !== DEMO_PLATE) return null;
  return { make: "Honda", model: "City", version: "Sedan EX 1.5 Flex Aut.", year: "2018" };
}

export function valuate(answers: CarAnswers): Valuation | null {
  const fipe = referenceValue(answers.make, answers.model, answers.version, answers.year);
  if (!fipe) return null;
  const years = Math.max(1, CURRENT_YEAR - Number(answers.year));
  const kmPerYear = answers.km > 0 ? answers.km / years : 0;
  const adjustments: Valuation["adjustments"] = [];

  if (answers.km > 0) {
    const r = RULES.kmPerYear;
    const pct = kmPerYear < r.low ? r.lowBonus : kmPerYear > r.high ? r.highPenalty : 0;
    if (pct) adjustments.push({ label: `Quilometragem (${Math.round(kmPerYear).toLocaleString("pt-BR")} km por ano)`, pct });
  }
  if (answers.singleOwner) adjustments.push({ label: "Único dono", pct: RULES.singleOwner });
  if (answers.collision && answers.collision !== "nenhuma") {
    adjustments.push({ label: `Colisão ${answers.collision === "media" ? "média" : answers.collision}`, pct: RULES.collision[answers.collision] });
  }
  if (answers.auction) adjustments.push({ label: "Passou por leilão", pct: RULES.auction });
  if (answers.owners && answers.owners !== "1") {
    adjustments.push({ label: answers.owners === "2" ? "2 donos" : "3 donos ou mais", pct: RULES.owners[answers.owners] });
  }
  if (answers.repaint) adjustments.push({ label: "Pintura ou peças trocadas", pct: RULES.repaint });

  const total = adjustments.reduce((sum, item) => sum + item.pct, 0);
  const estimate = fipe * (1 + total);
  const margin = Math.max(RULES.margin.min, estimate * RULES.margin.pct);
  const round = (value: number) => Math.round(value / 10) * 10;
  return {
    fipe,
    adjustments,
    estimate: round(estimate),
    min: round(estimate * (1 - RULES.rangeSpread)),
    max: round(estimate * (1 + RULES.rangeSpread)),
    net: round(estimate - margin),
    kmPerYear,
  };
}

export const brl = (value: number) => `R$ ${Math.round(value).toLocaleString("pt-BR")}`;
