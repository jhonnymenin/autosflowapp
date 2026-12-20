"use client";

/**
 * FE-01 — Carrossel institucional no topo, como no material de apoio: três
 * banners (vender, lojista, serviços) que passam sozinhos; o mouse pausa, no
 * celular dá pra arrastar, setas e bolinhas navegam e há o botão "Pausar".
 * Os banners vêm de `_data/banners.ts`.
 */
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useCallback, useRef, useState } from "react";

import { banners } from "../../_data/banners";
import { ChevronLeft, ChevronRight } from "../icons";
import { FeTag, useProto } from "../shell";
import { WordReveal, ease } from "../motion";
import { PillButton, PillLink } from "../ui";

const DURATION = 7000;

export function Hero() {
  const { openWaitlist } = useProto();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const progress = useMotionValue(0);
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  const go = useCallback(
    (next: number) => {
      setIndex((next + banners.length) % banners.length);
      progress.set(0);
    },
    [progress],
  );

  const stopped = paused || hover || !!reduce;
  useAnimationFrame((_, delta) => {
    if (stopped || document.hidden) return;
    const next = progress.get() + delta / DURATION;
    if (next >= 1) go(index + 1);
    else progress.set(next);
  });

  const banner = banners[index];

  return (
    <section
      ref={ref}
      aria-roledescription="carrossel"
      aria-label="Destaques institucionais"
      className="night relative isolate flex min-h-[clamp(40rem,94svh,58rem)] flex-col overflow-hidden"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
    >
      <FeTag code="FE-01" title="Carrossel institucional no topo" phase="Fase 1 + 2" className="left-4 top-[5.5rem] sm:left-10" />

      {/* Fundo de cada banner: vídeo com pôster, zoom lento e parallax. */}
      <motion.div className="absolute inset-0 -z-10" style={{ scale: mediaScale }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={banner.key}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1, transition: { opacity: { duration: 1.1, ease }, scale: { duration: 8, ease: "linear" } } }}
            exit={{ opacity: 0, transition: { duration: 1.1, ease } }}
          >
            {banner.video && !reduce ? (
              <video className="h-full w-full object-cover" src={banner.video} poster={banner.poster} autoPlay muted loop playsInline aria-hidden="true" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- fundo decorativo já otimizado
              <img src={banner.poster} alt="" className="h-full w-full object-cover" />
            )}
          </motion.div>
        </AnimatePresence>
        {/* Véu navy chapado, só para a leitura do texto (o sistema não usa degradê). */}
        <div className="absolute inset-0 bg-[rgb(26_33_41/0.58)]" />
      </motion.div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -70) go(index + 1);
          if (info.offset.x > 70) go(index - 1);
        }}
        style={{ y: contentY }}
        className="container-p relative z-10 flex flex-1 touch-pan-y flex-col justify-center pt-[8rem] pb-[18.5rem] sm:pb-64"
      >
        <AnimatePresence mode="wait">
          <motion.div key={banner.key} className="max-w-[56rem]" exit={{ opacity: 0, y: -24, transition: { duration: 0.35, ease } }}>
            <WordReveal as="h1" inView={false} delay={0.05} text={banner.title} className="t-mega" />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
              className="t-lead mt-6 max-w-xl text-white/85"
            >
              {banner.text}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="mt-10"
            >
              {"href" in banner.action ? (
                <PillLink href={banner.action.href} tone="blue">
                  {banner.cta}
                </PillLink>
              ) : (
                <PillButton tone="blue" onClick={() => openWaitlist("lojista")}>
                  {banner.cta}
                </PillButton>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Controles: abas com o nome de cada banner e o tempo dele (2px), setas e "Pausar".
          No celular as abas ocupam a largura toda e os botões descem para a linha de baixo. */}
      <div className="container-p absolute inset-x-0 bottom-36 z-10 sm:bottom-40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
          <div role="tablist" aria-label="Escolha o banner" className="grid min-w-0 grid-cols-3 gap-3 sm:max-w-[40rem] sm:flex-1 sm:gap-8">
            {banners.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => go(i)}
                className={`group relative pt-4 pb-1 text-left transition-colors ${i === index ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-white/25">
                  {i === index && <motion.span className="absolute inset-0 origin-left bg-white" style={{ scaleX: progress }} />}
                </span>
                <span className="t-spec block max-sm:tracking-[0.06em]">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Banner anterior"
              className="grid h-12 w-12 place-items-center border border-white/50 transition-colors hover:border-white hover:bg-white hover:text-[var(--night)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Próximo banner"
              className="grid h-12 w-12 place-items-center border border-white/50 transition-colors hover:border-white hover:bg-white hover:text-[var(--night)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="h-12 border border-white/50 px-5 text-[14px] font-semibold tracking-[0.035em] transition-colors hover:border-white hover:bg-white hover:text-[var(--night)]"
            >
              {paused ? "Retomar" : "Pausar"}
            </button>
          </div>
        </div>
        {"waitlist" in banner.action && (
          <p className="mt-3 hidden text-[14px] text-white/75 md:block">Fase 2 · por enquanto, lista de espera</p>
        )}
      </div>
    </section>
  );
}
