"use client";

/**
 * FE-08 — Depoimentos em carrossel com foto, como no material de apoio:
 * cartões com foto, nome e texto passando devagar; pausa com o mouse em cima.
 * Só depoimentos reais e autorizados (data/testimonials.ts). Enquanto a
 * autorização de imagem não chega, o avatar usa as iniciais.
 */
import { useState } from "react";

import type { Testimonial } from "@/data/testimonials";

import { Pause, Play } from "../icons";
import { FeTag } from "../shell";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return `${parts[0][0]}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`.toUpperCase();
}

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="mx-2 flex w-[19rem] shrink-0 flex-col bg-[var(--paper-2)] p-6 sm:mx-3 sm:w-[25rem] sm:p-8">
      <figcaption className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--ink)] text-[15px] font-bold text-white">{initials(item.author)}</span>
        <span>
          <span className="block text-[16px] font-semibold">{item.author}</span>
          {item.context && <span className="block text-[14px] text-[var(--ink-mute)]">{item.context}</span>}
        </span>
      </figcaption>
      <blockquote className="mt-6 line-clamp-5 text-[16px] leading-relaxed text-[var(--body)]">“{item.quote}”</blockquote>
    </figure>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;

  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];

  return (
    <section id="depoimentos" aria-labelledby="depo-titulo" className="paper relative overflow-hidden py-20 sm:py-24">
      <FeTag code="FE-08" title="Depoimentos em carrossel com foto" className="left-4 top-8 sm:left-10" />
      <div className="container-p flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="depo-titulo" className="t-display">
            O que nossos clientes dizem
          </h2>
          <p className="t-lead mt-4 max-w-xl text-[var(--body)]">
            {items.length} depoimentos enviados por clientes pelo WhatsApp, publicados com autorização.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="btn btn-secondary btn-sm"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {paused ? "Retomar" : "Pausar"}
        </button>
      </div>

      <div className="marquee-wrap mt-12 flex flex-col gap-6" data-paused={paused}>
        {rows.map((row, r) => (
          <div key={r} className="marquee" data-reverse={r === 1} style={{ ["--marquee-duration" as string]: `${80 + r * 14}s` }}>
            {[...row, ...row].map((item, i) => (
              <Card key={`${item.author}-${i}`} item={item} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
