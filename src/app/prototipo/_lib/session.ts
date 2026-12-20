"use client";

/**
 * Protótipo — conta, sessão, rascunho e carros enviados (pacote 03).
 *
 * TUDO vive só neste navegador (localStorage). Nada é enviado a servidor
 * nenhum: é uma simulação do fluxo para a equipe ver e testar. No produto,
 * cada função aqui vira uma chamada à API (Fastify) com a mesma regra.
 *
 * ACE-06: sair limpa o estado e avisa as outras abas (BroadcastChannel +
 * evento "storage"), e as páginas logadas param de mostrar dados na hora.
 */
import { useSyncExternalStore } from "react";

import type { Valuation } from "./valuation";

const KEY = "proto-conta-v1";
const CHANNEL = "proto-conta";

export const TERMS_VERSION = "v1 · 12/2026";

export interface ProtoUser {
  tipo: "pf" | "pj";
  /** Nome completo (PF) ou razão social (PJ). */
  name: string;
  firstName: string;
  email: string;
  phone: string;
  /** Documento já mascarado (ACE-04: a tela nunca mostra o documento inteiro). */
  docMasked: string;
  verified: boolean;
  marketing: boolean;
  termsVersion: string;
  termsAcceptedAt: string;
  /** ACE-04: a boas-vindas aparece uma vez só. */
  welcomed: boolean;
  createdAt: string;
}

export type ListingStatus =
  | "aguardando-agendamento"
  | "vistoria-agendada"
  | "laudo-em-analise"
  | "anunciado"
  | "vendido";

export const statusLabels: Record<ListingStatus, string> = {
  "aguardando-agendamento": "Aguardando agendamento",
  "vistoria-agendada": "Vistoria agendada",
  "laudo-em-analise": "Laudo em análise",
  anunciado: "Anunciado",
  vendido: "Vendido",
};

/** Linha do tempo do VEI-07: cadastro, vistoria, laudo, anúncio e venda. */
export const timelineSteps = ["Cadastro", "Vistoria", "Laudo", "Anúncio", "Venda"] as const;

export function timelineIndex(status: ListingStatus): number {
  return {
    "aguardando-agendamento": 0,
    "vistoria-agendada": 1,
    "laudo-em-analise": 2,
    anunciado: 3,
    vendido: 4,
  }[status];
}

export interface ProtoListing {
  id: string;
  make: string;
  model: string;
  version: string;
  year: string;
  km: number;
  city: string;
  address: string;
  point: string;
  /** Um valor só, igual em todas as telas (VEI-03 e VEI-07). */
  valuation: Valuation;
  status: ListingStatus;
  /** Só existe quando a vistoria foi de fato agendada (sem data fixa no código). */
  inspectionAt?: string;
  createdAt: string;
}

interface State {
  user: ProtoUser | null;
  /** Há sessão aberta neste navegador. */
  session: boolean;
  listings: ProtoListing[];
  draft: unknown;
}

const EMPTY: State = { user: null, session: false, listings: [], draft: null };

/* -------------------------------------------------------------------------
   Armazenamento + assinatura (useSyncExternalStore)
   ---------------------------------------------------------------------- */

let cachedRaw: string | null | undefined;
let cachedState: State = EMPTY;
const listeners = new Set<() => void>();
let channel: BroadcastChannel | null = null;

function read(): State {
  if (typeof window === "undefined") return EMPTY;
  const raw = window.localStorage.getItem(KEY);
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  try {
    cachedState = raw ? { ...EMPTY, ...(JSON.parse(raw) as State) } : EMPTY;
  } catch {
    cachedState = EMPTY;
  }
  return cachedState;
}

function write(next: State, broadcast?: "logout" | "change") {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
  if (broadcast) channel?.postMessage(broadcast);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (typeof window !== "undefined" && !channel && "BroadcastChannel" in window) {
    channel = new BroadcastChannel(CHANNEL);
    channel.onmessage = () => listeners.forEach((l) => l());
  }
  const onStorage = (event: StorageEvent) => event.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** `hydrated` é falso no servidor e na primeira pintura: nada pessoal aparece antes de ler a sessão. */
export function useProtoAccount(): State & { hydrated: boolean } {
  const state = useSyncExternalStore(subscribe, read, () => EMPTY);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return { ...state, hydrated };
}

/* -------------------------------------------------------------------------
   Ações
   ---------------------------------------------------------------------- */

/** ACE-01/ACE-02: cria a conta não confirmada e já abre a sessão (só vê a confirmação). */
export function createAccount(user: Omit<ProtoUser, "verified" | "welcomed" | "createdAt" | "termsAcceptedAt" | "termsVersion">) {
  const now = new Date().toISOString();
  write({
    ...read(),
    user: { ...user, verified: false, welcomed: false, createdAt: now, termsVersion: TERMS_VERSION, termsAcceptedAt: now },
    session: true,
    listings: [],
  }, "change");
}

export function updateEmail(email: string) {
  const state = read();
  if (state.user) write({ ...state, user: { ...state.user, email } }, "change");
}

export function confirmEmail() {
  const state = read();
  if (state.user) write({ ...state, user: { ...state.user, verified: true } }, "change");
}

export function markWelcomed() {
  const state = read();
  if (state.user) write({ ...state, user: { ...state.user, welcomed: true } }, "change");
}

/** ACE-05: só entra se a conta existe neste navegador e o e-mail confere. */
export function signIn(email: string): boolean {
  const state = read();
  if (!state.user || state.user.email.toLowerCase() !== email.trim().toLowerCase()) return false;
  write({ ...state, session: true }, "change");
  return true;
}

/** Conta de demonstração para quem só quer ver as telas logadas. */
export function signInDemo() {
  const now = new Date().toISOString();
  write({
    ...read(),
    user: {
      tipo: "pf",
      name: "Maria Souza",
      firstName: "Maria",
      email: "maria@exemplo.com",
      phone: "(11) 9****-**21",
      docMasked: "***.789.***-**",
      verified: true,
      marketing: false,
      welcomed: true,
      createdAt: now,
      termsVersion: TERMS_VERSION,
      termsAcceptedAt: now,
    },
    session: true,
  }, "change");
}

/** ACE-06: encerra a sessão aqui e nas outras abas. A conta de teste continua guardada para o próximo login. */
export function signOut() {
  write({ ...read(), session: false }, "logout");
}

/** Apaga tudo o que o protótipo guardou neste navegador. */
export function resetPrototype() {
  write({ ...EMPTY }, "logout");
}

export function saveDraft(draft: unknown) {
  const state = read();
  write({ ...state, draft });
}

export function loadDraft<T>(): T | null {
  return (read().draft as T) ?? null;
}

export function clearDraft() {
  write({ ...read(), draft: null });
}

export function addListing(listing: Omit<ProtoListing, "id" | "createdAt" | "status">): ProtoListing {
  const state = read();
  const item: ProtoListing = {
    ...listing,
    id: `CAD-${String(Date.now()).slice(-6)}`,
    createdAt: new Date().toISOString(),
    status: "aguardando-agendamento",
  };
  write({ ...state, listings: [item, ...state.listings], draft: null }, "change");
  return item;
}

/**
 * Simula a equipe trabalhando no backoffice (VEI-08): avança o status de um
 * carro. Ao agendar, a data aparece em todas as telas ao mesmo tempo.
 */
export function advanceListing(id: string) {
  const state = read();
  const order: ListingStatus[] = ["aguardando-agendamento", "vistoria-agendada", "laudo-em-analise", "anunciado", "vendido"];
  const listings = state.listings.map((item) => {
    if (item.id !== id) return item;
    const next = order[Math.min(order.length - 1, order.indexOf(item.status) + 1)];
    const date = new Date();
    date.setDate(date.getDate() + 3);
    date.setHours(10, 30, 0, 0);
    return {
      ...item,
      status: next,
      inspectionAt: next === "vistoria-agendada" ? date.toISOString() : item.inspectionAt,
    };
  });
  write({ ...state, listings }, "change");
}

/** ACE-05: aceita só destinos internos do protótipo (sem redirecionamento aberto). */
export function safeNext(next: string | null | undefined): string | null {
  if (!next) return null;
  if (!next.startsWith("/prototipo") || next.startsWith("//") || next.includes("://")) return null;
  return next;
}
