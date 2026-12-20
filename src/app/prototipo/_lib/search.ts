/**
 * FE-02 e CAT-01 — busca em linguagem natural (versão de protótipo, sem IA).
 *
 * Lê frases como "SUV automático até 130 mil" ou "civic ex 2017 até 100 mil"
 * e devolve filtros. É o mesmo interpretador na home (FE-02) e no catálogo
 * (CAT-01), para a busca se comportar igual nos dois lugares. No produto, a
 * mesma interface pode ser atendida por um modelo de IA pequeno (decisão em
 * aberto no FE-02); este parser mostra a experiência com o estoque real.
 *
 * Regra do CAT-01: o que o interpretador entende e NÃO existe no estoque
 * (um modelo, uma versão, uma cor, uma carroceria) é descartado e devolvido em
 * `discarded`, para a tela poder dizer isso com todas as letras. O que sobra
 * sem ser entendido vira busca por texto (`rest`).
 */
import type { BodyType } from "@/data/body-types";

import type { BadgeKey, ProtoCar } from "./types";

export type SealKey = Extract<BadgeKey, "verified" | "baixa-km" | "abaixo-fipe" | "super-preco">;

export interface Parsed {
  make?: string;
  model?: string;
  /** Versão como está no estoque ("LT 1.0 Turbo AT"). */
  version?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  body?: BodyType;
  fuel?: string;
  gearbox?: "Automático" | "Manual";
  maxKm?: number;
  /** Cor no singular feminino, como no filtro: "Preta", "Branca". */
  color?: string;
  seal?: SealKey;
  city?: string;
}

export type ParsedKey = keyof Parsed;

export interface Chip {
  key: ParsedKey;
  label: string;
}

export interface Understanding {
  parsed: Parsed;
  /** Palavras que não entendemos: a busca cai para o texto com elas. */
  rest: string;
  /** Entendido, mas fora do estoque (ex.: "Civic EX"): descartado. */
  discarded: string[];
}

export const norm = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Slug sem acento, o formato dos valores de múltipla escolha na URL. */
export const slugOf = (value: string) =>
  norm(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const COLOR_CANON: Record<string, string> = {
  branco: "branca",
  preto: "preta",
  vermelho: "vermelha",
  amarelo: "amarela",
  roxo: "roxa",
  dourado: "dourada",
};

/** "Branco" e "Branca" são a mesma cor no filtro: slug "branca". */
export function colorSlug(color: string): string {
  const first = norm(color).split(/\s+/)[0] ?? "";
  return COLOR_CANON[first] ?? first;
}

export function colorLabel(slug: string): string {
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

const BRL = new Intl.NumberFormat("pt-BR");

const MAKE_ALIASES: Record<string, string> = {
  vw: "Volkswagen",
  volks: "Volkswagen",
  chevy: "Chevrolet",
  gm: "Chevrolet",
  citroen: "Citroën",
  mercedes: "Mercedes-Benz",
  chery: "Caoa Chery",
};

/** Marcas conhecidas que podem não estar no estoque (para avisar, não filtrar). */
const KNOWN_MAKES = [
  "Jeep", "Nissan", "Renault", "Peugeot", "Kia", "Mitsubishi", "Mercedes-Benz", "Volvo",
  "Land Rover", "Porsche", "Caoa Chery", "BYD", "GWM", "RAM", "Suzuki", "Subaru", "Lexus", "JAC",
];

/**
 * Modelos conhecidos e a marca de cada um. Só servem para entender a frase:
 * se o modelo não está no estoque, ele é descartado (e a marca fica, se houver
 * carro dela). É o que faz "civic ex 2017 até 100 mil" virar Honda, 2017+ e
 * até R$ 100 mil, com o aviso de que não temos Civic EX agora.
 */
const KNOWN_MODELS: [string, string][] = [
  ["Civic", "Honda"], ["City", "Honda"], ["HR-V", "Honda"], ["WR-V", "Honda"], ["Accord", "Honda"],
  ["Corolla", "Toyota"], ["Yaris", "Toyota"], ["Hilux", "Toyota"], ["SW4", "Toyota"], ["Etios", "Toyota"], ["RAV4", "Toyota"],
  ["Compass", "Jeep"], ["Renegade", "Jeep"], ["Commander", "Jeep"],
  ["Kicks", "Nissan"], ["Versa", "Nissan"], ["Sentra", "Nissan"], ["Frontier", "Nissan"], ["March", "Nissan"],
  ["T-Cross", "Volkswagen"], ["Polo", "Volkswagen"], ["Virtus", "Volkswagen"], ["Gol", "Volkswagen"], ["Voyage", "Volkswagen"],
  ["Jetta", "Volkswagen"], ["Golf", "Volkswagen"], ["Tiguan", "Volkswagen"], ["Taos", "Volkswagen"], ["Amarok", "Volkswagen"],
  ["Saveiro", "Volkswagen"], ["Fox", "Volkswagen"],
  ["Cruze", "Chevrolet"], ["S10", "Chevrolet"], ["Spin", "Chevrolet"], ["Montana", "Chevrolet"], ["Equinox", "Chevrolet"],
  ["Prisma", "Chevrolet"], ["Cobalt", "Chevrolet"], ["Celta", "Chevrolet"],
  ["Strada", "Fiat"], ["Toro", "Fiat"], ["Mobi", "Fiat"], ["Uno", "Fiat"], ["Palio", "Fiat"], ["Pulse", "Fiat"],
  ["Fastback", "Fiat"], ["Cronos", "Fiat"], ["Siena", "Fiat"],
  ["Ka", "Ford"], ["EcoSport", "Ford"], ["Fiesta", "Ford"], ["Focus", "Ford"], ["Territory", "Ford"], ["Maverick", "Ford"],
  ["Sandero", "Renault"], ["Logan", "Renault"], ["Kwid", "Renault"], ["Duster", "Renault"], ["Captur", "Renault"], ["Oroch", "Renault"],
  ["208", "Peugeot"], ["Tucson", "Hyundai"], ["ix35", "Hyundai"], ["HB20S", "Hyundai"], ["Santa Fe", "Hyundai"],
  ["Sportage", "Kia"], ["Cerato", "Kia"], ["Picanto", "Kia"], ["Stonic", "Kia"],
  ["A3", "Audi"], ["A4", "Audi"], ["Q5", "Audi"], ["320i", "BMW"], ["X3", "BMW"],
  ["Outlander", "Mitsubishi"], ["L200", "Mitsubishi"], ["Pajero", "Mitsubishi"], ["Eclipse Cross", "Mitsubishi"],
  ["C4 Cactus", "Citroën"], ["Aircross", "Citroën"],
];

/** Nomes de versão comuns: logo depois de um modelo, contam como versão. */
const TRIMS = new Set([
  "ex", "exl", "exs", "lx", "lxs", "lxl", "touring", "si", "sport", "ltz", "lt", "ls", "premier", "activ",
  "xei", "xli", "gli", "xs", "xre", "xrx", "altis", "highline", "comfortline", "trendline", "limited",
  "longitude", "trailhawk", "titanium", "se", "sel", "freedom", "ranch", "volcano", "attractive", "drive",
  "trekking", "essence", "dynamic", "sense", "comfort", "platinum", "action", "attitude", "evolution", "vision",
]);

/** Palavras da versão que não identificam uma versão sozinhas. */
const GENERIC_VERSION_WORDS = new Set([
  "at", "mt", "cvt", "aut", "dct", "turbo", "flex", "tsi", "tfsi", "16v", "8v", "4x4", "4x2", "diesel", "hybrid",
  "active", "activeflex",
]);

const BODY_WORDS: [RegExp, BodyType][] = [
  [/\b(suvs?|utilitarios?|crossover)\b/, "suv"],
  [/\b(hatch|hatches|hatchback|compacto)\b/, "hatch"],
  [/\b(seda|sedas|sedan|sedans)\b/, "sedan"],
  [/\b(picapes?|pickups?|caminhonetes?)\b/, "picape"],
];

const BODY_LABEL: Record<BodyType, string> = {
  suv: "SUV",
  hatch: "Hatch",
  sedan: "Sedã",
  picape: "Picape",
};

const FUEL_WORDS: [RegExp, string][] = [
  [/\b(hibrid[oa]s?|hybrid)\b/, "Híbrido"],
  [/\bdiesel\b/, "Diesel"],
  [/\bflex\b/, "Flex"],
  [/\beletric[oa]s?\b/, "Elétrico"],
  [/\bgasolina\b/, "Gasolina"],
];

const COLOR_WORDS =
  /\b(branc[oa]s?|pret[oa]s?|prata|cinza|azul|vermelh[oa]s?|verde|amarel[oa]|marrom|bege|dourad[oa]|vinho|laranja|roxo)\b/;

const SEAL_WORDS: [RegExp, SealKey][] = [
  [/\babaixo da fipe\b/, "abaixo-fipe"],
  [/\b(com laudo|laudo|verified|vistoriado)\b/, "verified"],
  [/\b(super preco|oferta|promocao)\b/, "super-preco"],
];

const SEAL_LABEL: Record<SealKey, string> = {
  verified: "Com laudo Verified",
  "baixa-km": "Baixa km",
  "abaixo-fipe": "Abaixo da FIPE",
  "super-preco": "Super preço",
};

const CITIES = ["sao paulo", "campinas", "santos", "guarulhos", "osasco", "abc"];

/** Palavras de ligação: não viram busca por texto. */
const STOPWORDS = new Set([
  "de", "do", "da", "dos", "das", "e", "ou", "com", "em", "no", "na", "nos", "nas", "um", "uma", "o", "a", "os", "as",
  "para", "pra", "por", "ate", "mil", "k", "reais", "r$", "carro", "carros", "veiculo", "veiculos", "quero", "procuro",
  "busco", "preciso", "comprar", "mais", "menos", "novo", "nova", "novos", "ano", "anos", "modelo", "cambio", "km",
  "partir", "acima", "abaixo", "entre", "maximo", "max", "que", "seja", "tipo", "algum", "alguma", "bom", "boa",
  "usado", "usados", "seminovo", "seminovos", "cor", "motor", "versao", "marca", "valor", "preco", "custando",
  "rodado", "rodados", "pouco", "baixa", "quilometragem", "sp", "me", "mostre", "mostra", "tem", "temos", "voces",
]);

const trimLabel = (word: string) => (word.length <= 3 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1));

const escapeRe = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordRe = (value: string) => new RegExp(`(^|\\s)${escapeRe(value)}(?=\\s|$)`);

function toNumber(raw: string, unit?: string): number {
  let value = Number(raw.replace(/\./g, "").replace(",", "."));
  if (unit || value < 1000) value *= 1000;
  return Math.round(value);
}

/**
 * Lê a frase e devolve os filtros entendidos, o texto que sobrou e o que foi
 * descartado por não existir no estoque.
 */
export function parseSentence(text: string, cars: ProtoCar[]): Understanding {
  let t = ` ${norm(text)
    .replace(/,(?!\d)/g, " ")
    .replace(/[;!?"“”()]/g, " ")
    .replace(/\s+/g, " ")} `;
  const parsed: Parsed = {};
  const discarded: string[] = [];
  if (!t.trim()) return { parsed, rest: "", discarded };

  const eat = (fragment: string) => {
    t = t.replace(fragment, " ");
  };

  // Ano entre dois valores, antes do preço ("entre 2018 e 2020").
  const yearsBetween = t.match(/entre\s*(19[89]\d|20[0-3]\d)\s*e\s*(19[89]\d|20[0-3]\d)/);
  if (yearsBetween) {
    parsed.minYear = Number(yearsBetween[1]);
    parsed.maxYear = Number(yearsBetween[2]);
    eat(yearsBetween[0]);
  }

  // Quilometragem antes do preço: "até 50 mil km" não é preço.
  const km = t.match(/(?:ate|menos de|abaixo de)\s*(\d[\d.,]*)\s*(mil)?\s*km\b/);
  if (km) {
    parsed.maxKm = toNumber(km[1], km[2]);
    eat(km[0]);
  } else {
    const low = t.match(/\b(baixa km|baixa quilometragem|pouco rodado|pouca km)\b/);
    if (low) {
      parsed.maxKm = 60000;
      eat(low[0]);
    }
  }

  // Preço: "até 80 mil", "por menos de 100 mil", "entre 50 e 80 mil", "acima de 100 mil".
  const between = t.match(/entre\s*(?:r\$\s*)?(\d[\d.,]*)\s*(mil|k)?\s*e\s*(?:r\$\s*)?(\d[\d.,]*)\s*(mil|k)?/);
  if (between) {
    parsed.minPrice = toNumber(between[1], between[2] ?? between[4]);
    parsed.maxPrice = toNumber(between[3], between[4]);
    eat(between[0]);
  } else {
    const max = t.match(/(?:ate|menos de|abaixo de|no maximo|maximo|max)\s*(?:r\$\s*)?(\d[\d.,]*)\s*(mil|k)?/);
    if (max && !(Number(max[1]) >= 1990 && Number(max[1]) <= 2030 && !max[2])) {
      parsed.maxPrice = toNumber(max[1], max[2]);
      eat(max[0]);
    }
    const min = t.match(/(?:acima de|mais de|a partir de)\s*(?:r\$\s*)?(\d[\d.,]*)\s*(mil|k)/);
    if (min) {
      parsed.minPrice = toNumber(min[1], min[2]);
      eat(min[0]);
    }
  }

  // Ano: "2020", "2020 ou mais", "a partir de 2020", "até 2019".
  if (!yearsBetween) {
    const year = t.match(/(ate|antes de|no maximo)?\s*\b(19[89]\d|20[0-3]\d)\b/);
    if (year) {
      if (year[1]) parsed.maxYear = Number(year[2]);
      else parsed.minYear = Number(year[2]);
      eat(year[0]);
    }
  }

  // Modelo do estoque, do nome mais longo ao mais curto ("corolla cross" antes de "corolla").
  const stockModels = [...new Set(cars.map((car) => car.model))].sort((a, b) => b.length - a.length);
  const stockModel = stockModels.find((m) => wordRe(norm(m)).test(t));
  let knownModel: string | undefined;
  if (stockModel) {
    parsed.model = stockModel;
    parsed.make = cars.find((car) => car.model === stockModel)?.make;
    eat(` ${norm(stockModel)}`);
  } else {
    const entry = [...KNOWN_MODELS]
      .sort((a, b) => b[0].length - a[0].length)
      .find(([name]) => wordRe(norm(name)).test(t) || wordRe(norm(name).replace(/-/g, "")).test(t));
    if (entry) {
      knownModel = entry[0];
      const key = wordRe(norm(entry[0])).test(t) ? norm(entry[0]) : norm(entry[0]).replace(/-/g, "");
      const after = t.slice(t.indexOf(` ${key}`) + key.length + 1).trim().split(/\s+/)[0] ?? "";
      eat(` ${key}`);
      let label = entry[0];
      if (after && TRIMS.has(after)) {
        label = `${entry[0]} ${trimLabel(after)}`;
        eat(` ${after}`);
      }
      if (cars.some((car) => car.make === entry[1])) {
        parsed.make = entry[1];
        discarded.push(label);
      } else {
        discarded.push(`${entry[1]} ${label}`);
      }
    }
  }

  // Versão: uma palavra que só existe numa versão do estoque.
  if (parsed.model) {
    const versions = [...new Set(cars.filter((car) => car.model === parsed.model).map((car) => car.version))];
    const words = t
      .trim()
      .split(/\s+/)
      .filter((word) => word.length >= 2 && !GENERIC_VERSION_WORDS.has(word) && !STOPWORDS.has(word) && !/^[\d.,]+$/.test(word));
    for (const word of words) {
      const hits = versions.filter((version) => norm(version).split(/\s+/).includes(word));
      if (hits.length === 1) {
        parsed.version = hits[0];
        eat(` ${word}`);
        break;
      }
      if (hits.length === 0 && TRIMS.has(word)) {
        discarded.push(`${parsed.model} ${trimLabel(word)}`);
        eat(` ${word}`);
        break;
      }
    }
  } else if (!knownModel) {
    // Sem modelo: uma versão inconfundível ("xrx", "highline") também identifica o carro.
    const words = t
      .trim()
      .split(/\s+/)
      .filter((word) => /^[a-z][a-z0-9]{2,}$/.test(word) && !STOPWORDS.has(word) && !GENERIC_VERSION_WORDS.has(word));
    for (const word of words) {
      const hits = cars.filter((car) => norm(car.version).split(/\s+/)[0] === word);
      if (hits.length > 0 && new Set(hits.map((car) => car.model)).size === 1) {
        parsed.model = hits[0].model;
        parsed.make = hits[0].make;
        if (new Set(hits.map((car) => car.version)).size === 1) parsed.version = hits[0].version;
        eat(` ${word}`);
        break;
      }
    }
  }

  // Marca (se o modelo ainda não disse qual é).
  const stockMakes = [...new Set(cars.map((car) => car.make))];
  if (!parsed.make) {
    const make = stockMakes.find((m) => wordRe(norm(m)).test(t));
    const alias = Object.keys(MAKE_ALIASES).find((word) => wordRe(word).test(t));
    const known = KNOWN_MAKES.find((m) => wordRe(norm(m)).test(t));
    if (make) {
      parsed.make = make;
      eat(` ${norm(make)}`);
    } else if (alias) {
      const name = MAKE_ALIASES[alias];
      if (stockMakes.includes(name)) parsed.make = name;
      else if (!knownModel) discarded.push(name);
      eat(` ${alias}`);
    } else if (known) {
      if (!knownModel) discarded.push(known);
      eat(` ${norm(known)}`);
    }
  } else {
    // "honda civic": a marca já veio do modelo; tira a palavra da frase.
    const names = [parsed.make, ...Object.keys(MAKE_ALIASES).filter((key) => MAKE_ALIASES[key] === parsed.make)];
    for (const name of names) if (wordRe(norm(name)).test(t)) eat(` ${norm(name)}`);
  }

  for (const [pattern, body] of BODY_WORDS) {
    const match = t.match(pattern);
    if (match) {
      if (cars.some((car) => car.body === body)) parsed.body = body;
      else discarded.push(BODY_LABEL[body]);
      eat(match[0]);
      break;
    }
  }

  for (const [pattern, fuel] of FUEL_WORDS) {
    const match = t.match(pattern);
    if (match) {
      if (cars.some((car) => car.fuel === fuel)) parsed.fuel = fuel;
      else discarded.push(fuel);
      eat(match[0]);
      break;
    }
  }

  const gearbox = t.match(/\b(automatic[oa]s?|cambio automatico|cvt|manua(?:l|is))\b/);
  if (gearbox) {
    const value = gearbox[1].startsWith("manua") ? "Manual" : "Automático";
    if (cars.some((car) => car.gearbox === value)) parsed.gearbox = value;
    else discarded.push(value);
    eat(gearbox[0]);
  }

  const color = t.match(COLOR_WORDS);
  if (color) {
    const slug = colorSlug(color[1].replace(/s$/, ""));
    if (cars.some((car) => colorSlug(car.color) === slug)) parsed.color = colorLabel(slug);
    else discarded.push(`cor ${slug}`);
    eat(color[0]);
  }

  for (const [pattern, seal] of SEAL_WORDS) {
    const match = t.match(pattern);
    if (match) {
      if (cars.some((car) => car.badges.includes(seal))) parsed.seal = seal;
      eat(match[0]);
      break;
    }
  }

  const city = CITIES.find((c) => wordRe(c).test(t));
  if (city) {
    parsed.city = city === "abc" ? "ABC" : city.replace(/\b\w/g, (c) => c.toUpperCase()).replace("Sao", "São");
    eat(` ${city}`);
  }

  const rest = t
    .split(/\s+/)
    .filter((word) => word.length >= 2 && !STOPWORDS.has(word) && !/^[\d.,]+$/.test(word))
    .join(" ");

  return { parsed, rest, discarded };
}

/** Só os filtros (como a home usa desde o FE-02). */
export function parseQuery(text: string, cars: ProtoCar[]): Parsed {
  return parseSentence(text, cars).parsed;
}

const money = (value: number) =>
  value % 1000 === 0 ? `R$ ${BRL.format(value / 1000)} mil` : `R$ ${BRL.format(value)}`;

export function chipsOf(parsed: Parsed): Chip[] {
  const chips: Chip[] = [];
  if (parsed.make) chips.push({ key: "make", label: parsed.make });
  if (parsed.model) chips.push({ key: "model", label: parsed.model });
  if (parsed.version) chips.push({ key: "version", label: parsed.version });
  if (parsed.body) chips.push({ key: "body", label: BODY_LABEL[parsed.body] });
  if (parsed.minPrice && parsed.maxPrice)
    chips.push({ key: "maxPrice", label: `R$ ${BRL.format(parsed.minPrice / 1000)} a ${BRL.format(parsed.maxPrice / 1000)} mil` });
  else if (parsed.maxPrice) chips.push({ key: "maxPrice", label: `até ${money(parsed.maxPrice)}` });
  else if (parsed.minPrice) chips.push({ key: "minPrice", label: `acima de ${money(parsed.minPrice)}` });
  if (parsed.minYear && parsed.maxYear) chips.push({ key: "minYear", label: `${parsed.minYear} a ${parsed.maxYear}` });
  else if (parsed.minYear) chips.push({ key: "minYear", label: `${parsed.minYear} ou mais novo` });
  else if (parsed.maxYear) chips.push({ key: "maxYear", label: `até ${parsed.maxYear}` });
  if (parsed.gearbox) chips.push({ key: "gearbox", label: parsed.gearbox });
  if (parsed.fuel) chips.push({ key: "fuel", label: parsed.fuel });
  if (parsed.color) chips.push({ key: "color", label: parsed.color });
  if (parsed.seal) chips.push({ key: "seal", label: SEAL_LABEL[parsed.seal] });
  if (parsed.maxKm) chips.push({ key: "maxKm", label: `até ${BRL.format(parsed.maxKm)} km` });
  if (parsed.city) chips.push({ key: "city", label: parsed.city });
  return chips;
}

export function removeKey(parsed: Parsed, key: ParsedKey): Parsed {
  const next = { ...parsed };
  delete next[key];
  if (key === "maxPrice") delete next.minPrice;
  if (key === "minYear") delete next.maxYear;
  if (key === "make") {
    delete next.model;
    delete next.version;
  }
  if (key === "model") delete next.version;
  return next;
}

/** Ano: o filtro usa o ano-modelo (o segundo de "2020/2021"), como no CAT-02. */
export function filterCars(cars: ProtoCar[], p: Parsed): ProtoCar[] {
  return cars.filter((car) => {
    if (p.make && car.make !== p.make) return false;
    if (p.model && car.model !== p.model) return false;
    if (p.version && car.version !== p.version) return false;
    if (p.body && car.body !== p.body) return false;
    if (p.maxPrice && car.price > p.maxPrice) return false;
    if (p.minPrice && car.price < p.minPrice) return false;
    if (p.minYear && car.yearModel < p.minYear) return false;
    if (p.maxYear && car.yearModel > p.maxYear) return false;
    if (p.gearbox && car.gearbox !== p.gearbox) return false;
    if (p.fuel && car.fuel !== p.fuel) return false;
    if (p.color && colorSlug(car.color) !== colorSlug(p.color)) return false;
    if (p.seal && !car.badges.includes(p.seal)) return false;
    if (p.maxKm && (car.km <= 0 || car.km > p.maxKm)) return false;
    // Cidade: todo o estoque de hoje está em São Paulo, então não exclui.
    return true;
  });
}

/**
 * Leva os filtros para o catálogo do protótipo, com o vocabulário de URL do
 * DESIGN.md (um só para o site inteiro). `rest` vai como texto (q).
 */
export function catalogHref(p: Parsed, rest?: string): string {
  const qs = new URLSearchParams();
  if (rest?.trim()) qs.set("q", rest.trim());
  if (p.make) qs.set("marca", p.make);
  if (p.model) qs.set("modelo", p.model);
  if (p.version) qs.set("versao", p.version);
  if (p.minYear) qs.set("anoDe", String(p.minYear));
  if (p.maxYear) qs.set("anoAte", String(p.maxYear));
  if (p.minPrice) qs.set("precoMin", String(p.minPrice));
  if (p.maxPrice) qs.set("precoMax", String(p.maxPrice));
  if (p.maxKm) qs.set("kmMax", String(p.maxKm));
  if (p.gearbox) qs.set("cambio", slugOf(p.gearbox));
  if (p.fuel) qs.set("combustivel", slugOf(p.fuel));
  if (p.body) qs.set("carroceria", p.body);
  if (p.color) qs.set("cor", colorSlug(p.color));
  if (p.seal) qs.set("selos", p.seal);
  const query = qs.toString();
  return `/prototipo/catalogo${query ? `?${query}` : ""}`;
}

export function hasFilters(p: Parsed): boolean {
  return Object.values(p).some((value) => value !== undefined);
}
