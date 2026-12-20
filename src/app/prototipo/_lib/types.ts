import type { BodyType } from "@/data/body-types";

export type BadgeKey =
  | "verified"
  | "baixa-km"
  | "abaixo-fipe"
  | "super-preco"
  | "hibrido"
  | "assistida";

export const badgeLabels: Record<BadgeKey, string> = {
  verified: "Verified",
  "baixa-km": "Baixa km",
  "abaixo-fipe": "Abaixo da FIPE",
  "super-preco": "Super preço",
  hibrido: "Híbrido",
  assistida: "Venda assistida",
};

/** Carro sem placa: o único formato que pode ir para componentes de cliente. */
export interface ProtoCar {
  slug: string;
  ref: string;
  make: string;
  model: string;
  version: string;
  year: string;
  yearSort: number;
  km: number;
  kmLabel: string;
  price: number;
  priceLabel: string;
  fuel: string;
  color: string;
  body?: BodyType;
  bodyLabel?: string;
  gearbox: "Automático" | "Manual";
  photos: { src: string; width: number; height: number }[];
  badges: BadgeKey[];
  location: string;
  /** Ano-modelo (o segundo de "2020/2021"): é o ano que os filtros usam (CAT-02). */
  yearModel: number;
  /** Placa mascarada NO SERVIDOR (CAT-05): KMV2A33 vira KMV***3. Ausente sem placa. */
  maskedPlate?: string;
  /** Último caractere da placa, para o filtro "Final da placa" (rodízio e licenciamento). */
  plateEnd?: string;
  /** Nota do laudo, de EXEMPLO: só existe nos carros marcados como Verified. */
  laudo?: number;
  /** Cidade do veículo (CAT-03 · Localização). */
  city: string;
}
