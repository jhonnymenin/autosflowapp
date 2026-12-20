/**
 * CAT-06 — buscas recentes legíveis ("Honda Civic, até R$ 30 mil").
 *
 * Decisão de privacidade (LGPD) para o protótipo: o histórico vive só neste
 * navegador (localStorage), nada é enviado, e a pessoa limpa com um clique.
 * Se o produto quiser guardar no servidor ou usar para personalizar a home
 * (FE-04), isso pede consentimento, e fica em aberto no CAT-06.
 */
import { useSyncExternalStore } from "react";

export interface RecentSearch {
  label: string;
  query: string;
}

const KEY = "autosflow-proto:buscas-recentes";
const MAX = 5;
const EMPTY: RecentSearch[] = [];

let cachedRaw: string | null | undefined;
let cached: RecentSearch[] = EMPTY;
const listeners = new Set<() => void>();

function read(): RecentSearch[] {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as RecentSearch[]) : EMPTY;
    cached = Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item.label === "string" && typeof item.query === "string")
      : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(next: RecentSearch[]) {
  try {
    if (next.length === 0) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Navegação privada ou armazenamento cheio: sem histórico, sem erro.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => event.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useRecentSearches(): RecentSearch[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function rememberSearch(search: RecentSearch) {
  if (!search.label || !search.query) return;
  const current = read().filter((item) => item.query !== search.query && item.label !== search.label);
  write([search, ...current].slice(0, MAX));
}

export function clearRecentSearches() {
  write([]);
}
