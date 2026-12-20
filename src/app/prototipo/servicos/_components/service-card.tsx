"use client";

import Link from "next/link";

import Image from "@/components/image";

import type { Service, ServiceCategory } from "../../_data/services";
import { Clock } from "../../_components/icons";

const brl = new Intl.NumberFormat("pt-BR");

export function priceText(price: number | null): string {
  return price === null ? "Sob consulta" : `R$ ${brl.format(price)}`;
}

/**
 * Cartão de serviço (FE-12 e relacionados do FE-13), sem caixa: foto reta,
 * etiqueta de categoria no canto e o texto aberto embaixo (v3).
 */
export function ServiceCard({
  service,
  category,
  sizes = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
}: {
  service: Service;
  category?: ServiceCategory;
  sizes?: string;
}) {
  return (
    <Link href={`/prototipo/servicos/${service.slug}`} className="group flex h-full flex-col focus-visible:outline-offset-4">
      <span className="relative block aspect-[4/3] overflow-hidden bg-[var(--card)]">
        <Image
          src={service.images[0]}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
        />
        {category && (
          <span className="tag t-spec absolute top-0 left-0 bg-[var(--night)] px-2.5 py-1.5 text-white">{category.label}</span>
        )}
      </span>
      <span className="flex flex-1 flex-col pt-4">
        <span className="text-[20px] leading-tight font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--blue)]">
          {service.title}
        </span>
        <span className="mt-1.5 text-[14px] text-[var(--ink-mute)]">
          {service.partner} · {service.city}
        </span>
        <span className="mt-auto flex items-end justify-between gap-3 pt-5">
          <span className="flex items-center gap-1.5 text-[14px] text-[var(--ink-mute)]">
            <Clock className="h-4 w-4" /> {service.duration}
          </span>
          <span className="text-right text-[14px] text-[var(--ink-mute)]">
            {service.price === null ? (
              <span className="t-num text-[18px] text-[var(--ink)]">Sob consulta</span>
            ) : (
              <>
                a partir de <span className="t-num ml-1 text-[20px] text-[var(--ink)]">{priceText(service.price)}</span>
              </>
            )}
          </span>
        </span>
      </span>
    </Link>
  );
}
