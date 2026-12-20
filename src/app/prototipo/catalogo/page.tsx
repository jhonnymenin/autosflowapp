import type { Metadata } from "next";

import { protoCars } from "../_lib/cars";
import { Catalog } from "./_components/catalog";

export const metadata: Metadata = {
  title: "Catálogo de veículos",
  description:
    "Carros à venda na AutosFlow, em São Paulo: busca em texto livre, filtros por marca, modelo, versão, ano, preço e km, e laudo nos carros Verified.",
};

/**
 * CAT-01 a CAT-06 — catálogo do protótipo (pacote 02 do Lee).
 *
 * Componente de servidor: lê o estoque (`_lib/cars.ts`, que conhece a placa)
 * e entrega ao cliente só `ProtoCar[]`, com a placa já mascarada (CAT-05).
 * Os filtros vivem na URL (vocabulário do DESIGN.md) e abrem iguais quando o
 * link é compartilhado.
 */
export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first) query.set(key, first.slice(0, 200));
  }

  const cover =
    (protoCars.find((car) => car.model === "Nivus") ?? protoCars[0]).photos[0]?.src ?? "/imagens/prototipo/hero-servicos.jpg";

  return <Catalog cars={protoCars} initialQuery={query.toString()} cover={cover} />;
}
