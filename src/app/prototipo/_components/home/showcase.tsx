"use client";

/**
 * FE-04 — Destaques compactos com selos e personalização, como no material de
 * apoio: cinco carros por linha, com foto, modelo, versão, ano | km, local e
 * valor; selos de destaque; quem já pesquisou vê carros parecidos (aqui, um
 * interruptor simula esse visitante). O card é o mesmo do catálogo (CAT-05),
 * na variante compacta, e "Ver todos" abre o catálogo do protótipo.
 */
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";

import type { ProtoCar } from "../../_lib/types";
import { ChevronLeft, ChevronRight } from "../icons";
import { FeTag } from "../shell";
import { ease } from "../motion";
import { VehicleCard } from "../vehicle-card";

const recentSearches = ["Jeep Compass até 150 mil", "SUV automático"];

export function Showcase({ cars }: { cars: ProtoCar[] }) {
  const [personal, setPersonal] = useState(false);
  const railRef = useRef<HTMLUListElement>(null);
  const switchId = useId();

  const ordered = useMemo(() => {
    if (!personal) return cars;
    const score = (car: ProtoCar) => (car.body === "suv" ? 2 : 0) + (car.gearbox === "Automático" ? 1 : 0) + (car.model === "Compass" ? 3 : 0);
    return [...cars].sort((a, b) => score(b) - score(a));
  }, [cars, personal]);

  const scroll = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="destaques" aria-labelledby="destaques-titulo" className="soft relative scroll-mt-24 py-20 sm:py-24">
      <FeTag code="FE-04" title="Destaques compactos com selos e personalização" className="left-4 top-4 sm:left-10" />
      <div className="container-p">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="t-spec text-[var(--ink-mute)]">{personal ? "Para você" : "Em destaque"}</p>
            <div className="mt-3 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.h2
                  key={personal ? "p" : "d"}
                  id="destaques-titulo"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.55, ease }}
                  className="t-display"
                >
                  {personal ? "Com base no que você pesquisou" : "Carros selecionados para você"}
                </motion.h2>
              </AnimatePresence>
            </div>
            <AnimatePresence initial={false}>
              {personal && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-wrap items-center gap-2 overflow-hidden pt-4 text-[15px] text-[var(--ink-mute)]"
                >
                  Suas últimas buscas:
                  {recentSearches.map((search) => (
                    <span key={search} className="bg-[var(--ink)] px-3 py-1.5 font-medium text-white">
                      {search}
                    </span>
                  ))}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor={switchId} className="flex cursor-pointer items-center gap-3 text-[14px] font-medium text-[var(--body)]">
              Simular visitante que já pesquisou
              <button
                id={switchId}
                type="button"
                role="switch"
                aria-checked={personal}
                onClick={() => setPersonal((value) => !value)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${personal ? "bg-[var(--blue)]" : "bg-[var(--ink-soft)]"}`}
              >
                <motion.span className="absolute top-1 left-1 h-5 w-5 rounded-full bg-white" animate={{ x: personal ? 20 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
              </button>
            </label>
            <div className="ml-3 hidden gap-2 sm:flex">
              <button type="button" onClick={() => scroll(-1)} aria-label="Carros anteriores" className="grid h-12 w-12 place-items-center border border-[var(--hairline-strong)] bg-white transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Próximos carros" className="grid h-12 w-12 place-items-center border border-[var(--hairline-strong)] bg-white transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <LayoutGroup>
          <ul
            ref={railRef}
            className="rail mt-10 auto-cols-[72%] gap-6 pb-2 sm:auto-cols-[44%] md:auto-cols-[31%] lg:auto-cols-[calc((100%-4.5rem)/4)] xl:auto-cols-[calc((100%-6rem)/5)]"
          >
            {ordered.map((car, i) => (
              <motion.li
                layout
                key={car.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{ duration: 0.8, delay: Math.min(i, 5) * 0.07, ease, layout: { type: "spring", stiffness: 150, damping: 22 } }}
              >
                <VehicleCard car={car} variant="compact" />
              </motion.li>
            ))}
          </ul>
        </LayoutGroup>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Link href="/prototipo/catalogo" className="link-caps">
            Ver todos os {cars.length} carros
          </Link>
          <p className="text-[14px] text-[var(--ink-mute)]">Protótipo: as notas de laudo são de exemplo. A nota real vem da vistoria.</p>
        </div>
      </div>
    </section>
  );
}
