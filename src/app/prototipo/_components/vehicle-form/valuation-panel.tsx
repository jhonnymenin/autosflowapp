"use client";

/**
 * VEI-03 — a estimativa em linguagem comum: referência, cada ajuste, faixa
 * de venda e quanto fica para quem vende. Os mesmos números aparecem na
 * revisão (VEI-06), na confirmação e em Meus carros (VEI-07).
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { brl, type Valuation } from "../../_lib/valuation";
import { FeTag } from "../shell";
import { pct } from "./data";

export const ESTIMATE_NOTE = "É uma estimativa. O preço final é confirmado na vistoria.";
export const NET_NOTE =
  "A AutosFlow não compra o seu carro: ela anuncia e vende por você. Este é o valor que sobra depois da margem da AutosFlow, quando o carro for vendido.";

/** Número que troca deslizando quando muda (parado se a pessoa pediu menos movimento). */
export function Flip({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`relative inline-flex overflow-hidden ${className ?? ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={reduce ? { opacity: 0 } : { y: "70%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "-70%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Referência, ajustes e faixa. Sem números enquanto o carro não foi escolhido. */
export function ValuationLines({ valuation, compact }: { valuation: Valuation; compact?: boolean }) {
  return (
    <dl className={`flex flex-col ${compact ? "gap-2 text-[15px]" : "gap-2.5 text-[15.5px]"}`}>
      <div className="flex items-baseline justify-between gap-4">
        <dt>Referência (exemplo)</dt>
        <dd className="t-num shrink-0">{brl(valuation.fipe)}</dd>
      </div>
      {valuation.adjustments.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-4 text-[var(--ink-mute)]">
          <dt>{item.label}</dt>
          <dd className={`t-num shrink-0 ${item.pct > 0 ? "text-[#0f7a40]" : "text-[#b42318]"}`}>{pct(item.pct)}</dd>
        </div>
      ))}
      {valuation.adjustments.length === 0 && (
        <div className="text-[14px] text-[var(--ink-mute)]">Sem ajustes: a quilometragem está dentro do uso normal.</div>
      )}
    </dl>
  );
}

export function ValuationPanel({ valuation }: { valuation: Valuation | null }) {
  return (
    <section aria-labelledby="estimativa-titulo" className="relative rounded-[16px] bg-white p-6 sm:p-7">
      <FeTag code="VEI-03" title="Avaliação clara (referência e ajustes)" className="-top-4 left-4" />
      <h2 id="estimativa-titulo" className="text-[19px] font-semibold tracking-[-0.01em]">
        Quanto vale o seu carro
      </h2>

      {!valuation ? (
        <div className="mt-5">
          <p className="text-[15.5px] leading-relaxed text-[var(--ink-mute)]">
            Escolha marca, modelo, versão e ano e conte a quilometragem. A estimativa aparece aqui, com cada ajuste explicado.
          </p>
          <div aria-hidden="true" className="mt-6 flex flex-col gap-3">
            {[0.9, 0.7, 0.8].map((w, i) => (
              <span key={i} className="h-3 rounded-full bg-[var(--paper)]" style={{ width: `${w * 100}%` }} />
            ))}
            <span className="mt-3 h-9 w-3/4 rounded-[8px] bg-[var(--paper)]" />
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <p className="sr-only" aria-live="polite">
            {`Faixa estimada de ${brl(valuation.min)} a ${brl(valuation.max)}. Fica para você cerca de ${brl(valuation.net)}.`}
          </p>
          <ValuationLines valuation={valuation} />

          <div className="mt-6 rounded-[12px] bg-[var(--paper-2)] p-4">
            <p className="text-[14px] font-semibold text-[var(--ink-mute)]">Faixa estimada de venda</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[clamp(1.5rem,2.3vw,1.9rem)] leading-tight">
              <Flip value={brl(valuation.min)} className="t-num" />
              <span className="text-[0.6em] font-medium text-[var(--ink-mute)]">a</span>
              <Flip value={brl(valuation.max)} className="t-num" />
            </p>
            <RangeBar valuation={valuation} />
            <p className="mt-2 text-[12.5px] text-[var(--ink-mute)]">O traço preto marca a referência.</p>
          </div>

          <div className="mt-4 rounded-[12px] bg-[var(--ink)] p-4 text-white">
            <p className="text-[14px] font-semibold text-white/70">Fica para você, cerca de</p>
            <p className="mt-1 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight">
              <Flip value={brl(valuation.net)} className="t-num" />
            </p>
            <p className="mt-2 text-[13.5px] leading-snug text-white/70">{NET_NOTE}</p>
          </div>
        </div>
      )}

      <p className="mt-5 text-[14px] font-medium">{ESTIMATE_NOTE}</p>
    </section>
  );
}

/** Régua simples: onde a faixa fica em relação à referência. */
function RangeBar({ valuation }: { valuation: Valuation }) {
  const lo = valuation.fipe * 0.8;
  const hi = valuation.fipe * 1.2;
  const at = (v: number) => `${Math.min(100, Math.max(0, ((v - lo) / (hi - lo)) * 100))}%`;
  return (
    <div aria-hidden="true" className="relative mt-4 h-2 rounded-full bg-[var(--paper-3)]">
      <motion.span
        className="absolute inset-y-0 rounded-full bg-[var(--blue)]"
        animate={{ left: at(valuation.min), right: `calc(100% - ${at(valuation.max)})` }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <span className="absolute -top-1 h-4 w-[2px] rounded-full bg-[var(--ink)]" style={{ left: at(valuation.fipe) }} />
    </div>
  );
}
