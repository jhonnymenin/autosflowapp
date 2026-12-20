"use client";

/**
 * Peças do protótipo (ver DESIGN.md, v3 "Precisão"): botões retos, link de
 * texto em caixa alta, revelação de mídia por cortina, odômetro, letreiro e
 * cabeçalho de seção.
 */
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "motion/react";
import Link from "next/link";
import { useRef } from "react";

import { WordReveal, ease } from "./motion";

/* -------------------------------------------------------------------------
   Botões (v3): retângulo de 48px, rótulo 14px 700, sem seta. Os nomes
   PillLink/PillButton ficaram da v2 para não mexer em todas as telas.
   ---------------------------------------------------------------------- */

type Tone = "blue" | "white" | "ink" | "ghost-night" | "ghost-paper" | "signal";

const toneClass: Record<Tone, string> = {
  blue: "btn-primary",
  signal: "btn-primary",
  white: "btn-white",
  ink: "btn-ink",
  "ghost-night": "btn-on-dark",
  "ghost-paper": "btn-secondary",
};

export const buttonClass = (tone: Tone = "blue", size: "md" | "lg" = "lg") => `btn ${toneClass[tone]} ${size === "md" ? "btn-sm" : ""}`;

export function PillLink({
  href,
  children,
  tone = "blue",
  size = "lg",
  external,
  cursor,
  className,
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  size?: "md" | "lg";
  /** Sem efeito na v3 (o botão não segue mais o mouse). */
  magnetic?: boolean;
  external?: boolean;
  cursor?: string;
  className?: string;
}) {
  const cls = `${buttonClass(tone, size)} ${className ?? ""}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} data-cursor={cursor}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} data-cursor={cursor}>
      {children}
    </Link>
  );
}

export function PillButton({
  children,
  tone = "blue",
  size = "lg",
  magnetic: _magnetic,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; size?: "md" | "lg"; magnetic?: boolean }) {
  void _magnetic;
  return (
    <button type="button" {...rest} className={`${buttonClass(tone, size)} ${rest.className ?? ""}`}>
      {children}
    </button>
  );
}

/** Link de texto em caixa alta com "›" (VER TODOS OS CARROS ›). */
export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link-caps ${className ?? ""}`}>
      {children}
    </a>
  ) : (
    <Link href={href} className={`link-caps ${className ?? ""}`}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------
   Mídia que entra por cortina
   ---------------------------------------------------------------------- */

export function MediaReveal({
  children,
  className,
  delay = 0,
  parallax = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Deslocamento em % durante a rolagem (0 = sem parallax). */
  parallax?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, delay, ease }}
    >
      <motion.div
        className="absolute inset-[-8%]"
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, delay, ease }}
        style={parallax ? { y } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------
   Odômetro: cada dígito é um rolo
   ---------------------------------------------------------------------- */

function Digit({ value, run, delay }: { value: number; run: boolean; delay: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-baseline leading-none">
      <motion.span
        className="flex flex-col"
        initial={{ y: "0%" }}
        animate={run ? { y: `-${(value + 10) * 5}%` } : { y: "0%" }}
        transition={{ duration: 1.8 + delay, delay: delay * 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: "20em" }}
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="block h-[1em] leading-none">
            {i % 10}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const chars = value.split("");
  let digitIndex = 0;
  return (
    <span ref={ref} className={`t-num inline-flex items-baseline ${className ?? ""}`} aria-label={value}>
      {chars.map((char, i) => {
        if (/\d/.test(char)) {
          const d = digitIndex++;
          return reduce ? (
            <span key={i} aria-hidden="true">{char}</span>
          ) : (
            <span key={i} aria-hidden="true">
              <Digit value={Number(char)} run={seen} delay={d * 0.12} />
            </span>
          );
        }
        return (
          <span key={i} aria-hidden="true">
            {char}
          </span>
        );
      })}
    </span>
  );
}

/* -------------------------------------------------------------------------
   Letreiro gigante que acelera e inclina com a velocidade da rolagem
   ---------------------------------------------------------------------- */

export function VelocityMarquee({
  words,
  baseSpeed = 3,
  className,
  tone = "night",
}: {
  words: string[];
  baseSpeed?: number;
  className?: string;
  tone?: "night" | "paper" | "blue";
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const direction = useRef(1);
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseSpeed * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * Math.abs(f);
    x.set(x.get() - move);
  });

  const toneClass =
    tone === "night" ? "bg-[var(--night)] text-[var(--on-night)]" : tone === "blue" ? "bg-[var(--blue)] text-white" : "bg-[var(--paper)] text-[var(--ink)]";

  const row = (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="flex items-center">
          <span>{word}</span>
          <span aria-hidden="true" className="mx-[0.5em] inline-block h-[0.14em] w-[0.6em] bg-current opacity-40" />
        </span>
      ))}
    </>
  );

  return (
    <div aria-hidden="true" className={`overflow-hidden py-6 sm:py-10 ${toneClass} ${className ?? ""}`}>
      <motion.div style={{ x: pos }} className="t-mega flex w-max whitespace-nowrap">
        {row}
        {row}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Cabeçalho de seção: título grande + frase + ação opcional
   ---------------------------------------------------------------------- */

export function SectionHead({
  title,
  lead,
  id,
  action,
  tone = "paper",
  className,
}: {
  title: string;
  lead?: string;
  id?: string;
  action?: React.ReactNode;
  tone?: "paper" | "night";
  className?: string;
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className ?? ""}`}>
      <div className="lg:col-span-8">
        <WordReveal as="h2" text={title} className="t-display" />
        {lead && (
          <motion.p
            id={id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className={`t-lead mt-6 max-w-2xl ${tone === "night" ? "text-[var(--on-night-mute)]" : "text-[var(--ink-mute)]"}`}
          >
            {lead}
          </motion.p>
        )}
      </div>
      {action && <div className="lg:col-span-4 lg:justify-self-end">{action}</div>}
    </div>
  );
}
