/**
 * Protótipo — dados de EXEMPLO do cadastro do carro (VEI-05).
 *
 * Sem API de CEP: uma tabelinha local responde por três CEPs, para ninguém
 * mandar dado a serviço de fora durante a apresentação. No produto, o CEP
 * consulta um serviço de endereço e os pontos vêm da rede credenciada
 * (Checkmat como primeiro parceiro, decisão em aberto no VEI-05).
 */
import { brl, type Collision, type Owners } from "../../_lib/valuation";

export interface Address {
  street: string;
  district: string;
  city: string;
  uf: string;
}

export interface InspectionPoint {
  id: string;
  name: string;
  detail: string;
  /** Distância em km; 0 = vamos até a pessoa. */
  km: number;
  mobile?: boolean;
  /** Posição no mapa ilustrativo, em % (x, y). */
  pin: [number, number];
}

interface CepEntry {
  address: Address;
  points: InspectionPoint[];
}

export const MOBILE_POINT: InspectionPoint = {
  id: "movel",
  name: "Vistoria móvel",
  detail: "Vamos até você, no endereço informado",
  km: 0,
  mobile: true,
  pin: [50, 52],
};

/** CEPs de teste do protótipo. */
export const CEP_SAMPLE: Record<string, CepEntry> = {
  "01310100": {
    address: { street: "Avenida Paulista", district: "Bela Vista", city: "São Paulo", uf: "SP" },
    points: [
      { id: "checkmat-paulista", name: "Checkmat · ponto credenciado (exemplo)", detail: "Região da Av. Paulista", km: 2.1, pin: [72, 24] },
      { id: "credenciado-pinheiros", name: "Ponto credenciado Pinheiros (exemplo)", detail: "Região de Pinheiros", km: 4.8, pin: [18, 26] },
    ],
  },
  "04208050": {
    address: { street: "Rua Silva Bueno", district: "Ipiranga", city: "São Paulo", uf: "SP" },
    points: [
      { id: "checkmat-ipiranga", name: "Checkmat · ponto credenciado (exemplo)", detail: "Região do Ipiranga", km: 1.3, pin: [70, 40] },
      { id: "credenciado-vila-mariana", name: "Ponto credenciado Vila Mariana (exemplo)", detail: "Região da Vila Mariana", km: 3.6, pin: [24, 22] },
    ],
  },
  /** Fora da rede: só vistoria móvel ou contato da equipe. A rua vem em branco, como em CEPs de cidade inteira. */
  "13025000": {
    address: { street: "", district: "Cambuí", city: "Campinas", uf: "SP" },
    points: [],
  },
};

export const TEST_CEPS = ["01310-100", "04208-050", "13025-000"];

export function lookupCep(cep: string): CepEntry | null {
  return CEP_SAMPLE[cep.replace(/\D/g, "")] ?? null;
}

/** Pontos para um CEP, do mais perto ao mais longe, com a vistoria móvel por último. */
export function pointsFor(cep: string): InspectionPoint[] {
  const entry = lookupCep(cep);
  const near = entry ? [...entry.points].sort((a, b) => a.km - b.km) : [];
  return [...near, MOBILE_POINT];
}

/** Rascunho do cadastro: guardado a cada mudança (VEI-06). */
export interface VehicleDraft {
  step: 1 | 2 | 3;
  plate: string;
  make: string;
  model: string;
  version: string;
  year: string;
  km: string;
  singleOwner: boolean;
  refineOpen: boolean;
  collision: Collision;
  auction: boolean;
  /** Marcou "Sim" no leilão e ainda não confirmou (VEI-04). */
  auctionPending: boolean;
  owners: Owners;
  repaint: boolean;
  cep: string;
  street: string;
  district: string;
  city: string;
  uf: string;
  number: string;
  complement: string;
  pointId: string | null;
  confirmed: boolean;
}

export const EMPTY_DRAFT: VehicleDraft = {
  step: 1,
  plate: "",
  make: "",
  model: "",
  version: "",
  year: "",
  km: "",
  singleOwner: false,
  refineOpen: false,
  collision: "nenhuma",
  auction: false,
  auctionPending: false,
  owners: "1",
  repaint: false,
  cep: "",
  street: "",
  district: "",
  city: "",
  uf: "",
  number: "",
  complement: "",
  pointId: null,
  confirmed: false,
};

export const pct = (value: number) =>
  `${value > 0 ? "+" : "−"}${Math.abs(value * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

/** Valor em reais sem quebrar a linha entre "R$" e o número. */
export const money = (value: number) => brl(value).replace(" ", "\u00a0");

export const kmNumber = (masked: string) => Number(masked.replace(/\D/g, "")) || 0;

/** Data da vistoria no horário deste navegador (o mesmo usado para marcá-la). */
export function formatInspection(iso: string): string {
  const date = new Date(iso);
  const day = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" }).format(date);
  const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(date);
  return `${day}, às ${time}`;
}
