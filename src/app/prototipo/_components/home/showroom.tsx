"use client";

/**
 * Proposta extra — A vitrine. Os carros de verdade, recortados das fotos da
 * própria unidade (fundo removido), num estúdio claro, como num configurador:
 * entram no palco como quem chega dirigindo e freia. Arrastar, setas do
 * teclado, botões e miniaturas trocam o carro.
 */
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { badgeLabels, type ProtoCar } from "../../_lib/types";
import { ChevronLeft, ChevronRight } from "../icons";
import { FeTag, useProto } from "../shell";
import { WordReveal, ease } from "../motion";
import { PillLink } from "../ui";

export interface StageCar {
  car: ProtoCar;
  cutout: { src: string; width: number; height: number };
}

const AUTOPLAY = 6500;

export function Showroom({ items }: { items: StageCar[] }) {
  const { toast } = useProto();
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState<[number, 1 | -1]>([0, 1]);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });

  const go = useCallback(
    (next: number, direction: 1 | -1) => setState([(next + items.length) % items.length, direction]),
    [items.length],
  );

  useEffect(() => {
    if (reduce || hover || !inView) return;
    const timer = window.setTimeout(() => go(index + 1, 1), AUTOPLAY);
    return () => window.clearTimeout(timer);
  }, [index, hover, inView, reduce, go]);

  const { car, cutout } = items[index];
  const specs = [
    ["Ano", car.year],
    ["Km", car.kmLabel],
    ["Câmbio", car.gearbox],
    ["Combustível", car.fuel],
  ];

  return (
    <section
      ref={ref}
      id="vitrine"
      aria-roledescription="carrossel"
      aria-label="A vitrine: carros do estoque"
      className="soft relative scroll-mt-0 overflow-hidden pt-16 pb-16 sm:pt-20"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1, 1);
        if (event.key === "ArrowLeft") go(index - 1, -1);
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <FeTag code="Extra" title="Proposta fora do material de apoio" status="Proposta" className="left-4 top-6 sm:left-10" />

      <div className="container-p relative z-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <WordReveal as="h2" text="A vitrine." className="t-display" />
          <p className="t-lead mt-5 max-w-xl text-[var(--body)]">
            Carros de verdade, recortados das fotos da própria unidade. Arraste para trocar de carro.
          </p>
        </div>
        <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
          <span className="t-num mr-2 text-[17px] text-[var(--ink-mute)]">
            <span className="text-[var(--ink)]">{index + 1}</span> de {items.length}
          </span>
          <button
            type="button"
            onClick={() => go(index - 1, -1)}
            aria-label="Carro anterior"
            className="grid h-12 w-12 place-items-center border border-[var(--hairline-strong)] bg-white transition-colors hover:border-[var(--ink)]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1, 1)}
            aria-label="Próximo carro"
            className="grid h-12 w-12 place-items-center bg-[var(--ink)] text-white transition-colors hover:bg-black"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Palco */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (info.offset.x < -80) go(index + 1, 1);
          if (info.offset.x > 80) go(index - 1, -1);
        }}
        className="relative mt-4 h-[clamp(20rem,60vw,40rem)] touch-pan-y select-none"
      >
        {/* Piso do estúdio: um degrau de tom, sem brilho. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[24%] bg-[var(--paper-3)]" />

        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={car.slug}
            custom={dir}
            initial={reduce ? { opacity: 0 } : { x: `${dir * 70}%`, opacity: 0, filter: "blur(14px)" }}
            animate={reduce ? { opacity: 1 } : { x: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { x: `${-dir * 70}%`, opacity: 0, filter: "blur(14px)" }}
            transition={{ x: { type: "spring", stiffness: 70, damping: 17, mass: 1.1 }, opacity: { duration: 0.5 }, filter: { duration: 0.6 } }}
            className="absolute inset-x-0 bottom-[14%] mx-auto flex w-[min(92vw,62rem)] justify-center"
          >
            <motion.div
              className="relative w-full"
              initial={{ y: 0 }}
              animate={reduce ? undefined : { y: [0, 5, -2, 0] }}
              transition={{ duration: 0.9, delay: 0.75, ease: "easeOut" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- recorte PNG/WebP com transparência */}
              <img
                src={cutout.src}
                width={cutout.width}
                height={cutout.height}
                alt={`${car.make} ${car.model} ${car.version}, ${car.color.toLowerCase()}`}
                draggable={false}
                className="relative z-10 mx-auto h-auto max-h-[clamp(16rem,38vw,33rem)] w-auto drop-shadow-[0_24px_18px_rgb(0_0_0/0.22)]"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Ficha do carro */}
      <div className="container-p relative z-10 pt-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${car.slug}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="t-spec text-[var(--ink-mute)]">{car.make}</span>
                {car.badges.slice(0, 2).map((badge) => (
                  <span key={badge} className={`tag t-spec ${badge === "verified" ? "bg-[var(--blue)] text-white" : "bg-white text-[var(--ink)]"}`}>
                    {badgeLabels[badge]}
                  </span>
                ))}
              </div>
              <h3 className="t-display mt-3">
                {car.model} <span className="font-light text-[var(--ink-mute)]">{car.version}</span>
              </h3>
              <dl className="mt-8 grid grid-cols-2 border-t border-[var(--hairline-strong)] sm:grid-cols-4">
                {specs.map(([label, value]) => (
                  <div key={label} className="border-[var(--hairline-strong)] py-4 pr-4 sm:border-l sm:pl-5 sm:first:border-l-0 sm:first:pl-0">
                    <dd className="text-[20px] font-semibold">{value}</dd>
                    <dt className="t-spec mt-1 text-[var(--ink-mute)]">{label}</dt>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
          <div className="lg:col-span-5 lg:text-right">
            <div className="h-[clamp(2.8rem,5vw,4.8rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={`price-${car.slug}`}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.7, ease }}
                  className="t-num text-[clamp(2.4rem,4.4vw,4rem)] leading-none text-[var(--ink)]"
                >
                  {car.priceLabel}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:justify-end">
              <button
                type="button"
                onClick={() => toast(`Test-drive do ${car.model}: escolhe o dia e a gente confirma no WhatsApp.`)}
                className="btn btn-secondary"
              >
                Agendar test-drive
              </button>
              <PillLink href={`/veiculos/${car.slug}`} tone="blue">
                Ver este carro
              </PillLink>
            </div>
          </div>
        </div>

        {/* Miniaturas */}
        <div role="tablist" aria-label="Escolha o carro" className="rail mt-12 auto-cols-[38%] gap-px bg-[var(--hairline)] sm:auto-cols-[24%] lg:auto-cols-fr lg:overflow-visible">
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.car.slug}
                role="tab"
                aria-selected={active}
                onClick={() => go(i, i > index ? 1 : -1)}
                className="group relative flex flex-col items-center gap-2 bg-[var(--paper-2)] px-2 pt-4 pb-4 transition-colors hover:bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- miniatura do recorte */}
                <img
                  src={item.cutout.src}
                  alt=""
                  className={`h-14 w-auto object-contain transition-[transform,opacity] duration-500 sm:h-16 ${active ? "scale-105 opacity-100" : "opacity-45 group-hover:opacity-80"}`}
                />
                <span className={`text-[14px] font-semibold ${active ? "text-[var(--ink)]" : "text-[var(--ink-mute)]"}`}>{item.car.model}</span>
                {active && (
                  <motion.span layoutId="stage-active" className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ink)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
