"use client";

/**
 * VEI-07 — a mesma linha do tempo em todas as telas: cadastro, vistoria,
 * laudo, anúncio e venda. Só a etapa atual e as anteriores acendem.
 */
import { motion } from "motion/react";

import { timelineSteps } from "../../_lib/session";
import { Check } from "../icons";
import { ease } from "../motion";

export function StatusTimeline({ current, tone = "paper" }: { current: number; tone?: "paper" | "white" }) {
  return (
    <ol className="grid grid-cols-5 gap-1" aria-label="Etapas do seu carro">
      {timelineSteps.map((step, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={step} aria-current={now ? "step" : undefined} className="flex flex-col gap-2">
            <span className={`relative h-[3px] overflow-hidden ${tone === "paper" ? "bg-[var(--hairline-strong)]" : "bg-[var(--hairline)]"}`}>
              {(done || now) && (
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                  className={`absolute inset-0 origin-left ${now ? "bg-[var(--blue)]" : "bg-[var(--ink)]"}`}
                />
              )}
            </span>
            <span className={`flex items-start gap-1 text-[13px] leading-tight sm:text-[14px] ${now ? "text-[var(--ink)] sm:font-semibold" : done ? "text-[var(--ink)]" : "text-[var(--ink-mute)]"}`}>
              {done && <Check className="mt-px hidden h-3.5 w-3.5 shrink-0 sm:block" />}
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
